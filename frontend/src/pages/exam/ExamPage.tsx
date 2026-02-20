import React, { useState, useEffect } from "react";
import { Search, Filter, ArrowUpDown } from "lucide-react";
import {
  examDummyData,
  categories,
  examTypes,
  states,
  educationLevels,
  ExamCardData,
} from "./data/examData";
import ExamHighlights from "./components/ExamHighlights";
import ExamCards from "./components/ExamCards";
import UpcomingBatchesCTA from "./components/UpcomingBatchesCTA/UpcomingBatchesCTA";
import FilterSection from "./components/FilterSection";
import "./styles/ExamPage.css";

interface FilterState {
  category: string;
  type: string;
  state: string;
  education: string;
  search: string;
  mode: string;
  difficulty: string;
}

const ExamPage: React.FC = () => {
  const [filteredExams, setFilteredExams] =
    useState<ExamCardData[]>(examDummyData);
  const [filters, setFilters] = useState<FilterState>({
    category: "All Categories",
    type: "All Types",
    state: "All India",
    education: "All Levels",
    search: "",
    mode: "All Modes",
    difficulty: "All Levels",
  });
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<string>("relevance");

  useEffect(() => {
    filterExams();
  }, [filters, sortBy]);

  const filterExams = () => {
    let filtered = examDummyData.filter((exam) => {
      const matchesCategory =
        filters.category === "All Categories" ||
        exam.category === filters.category;
      const matchesType =
        filters.type === "All Types" || exam.type === filters.type;
      const matchesState =
        filters.state === "All India" || exam.states.includes(filters.state);
      const matchesEducation =
        filters.education === "All Levels" ||
        exam.eligibility
          .toLowerCase()
          .includes(filters.education.toLowerCase());
      const matchesSearch =
        filters.search === "" ||
        exam.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        exam.conductingBody
          .toLowerCase()
          .includes(filters.search.toLowerCase()) ||
        exam.category.toLowerCase().includes(filters.search.toLowerCase());
      const matchesMode =
        filters.mode === "All Modes" || exam.mode === filters.mode;
      const matchesDifficulty =
        filters.difficulty === "All Levels" ||
        exam.difficultyLevel === filters.difficulty;

      return (
        matchesCategory &&
        matchesType &&
        matchesState &&
        matchesEducation &&
        matchesSearch &&
        matchesMode &&
        matchesDifficulty
      );
    });

    // Sorting
    const difficultyRank: Record<string, number> = {
      Easy: 0,
      Medium: 1,
      Hard: 2,
    };

    if (sortBy === "relevance") {
      filtered.sort((a, b) => {
        if (a.isTrending && !b.isTrending) return -1;
        if (!a.isTrending && b.isTrending) return 1;
        if (a.isPopular && !b.isPopular) return -1;
        if (!a.isPopular && b.isPopular) return 1;
        return b.popularityScore - a.popularityScore;
      });
    } else if (sortBy === "popularity") {
      filtered.sort((a, b) => b.popularityScore - a.popularityScore);
    } else if (sortBy === "examDate") {
      const toTime = (e: ExamCardData) =>
        e.upcomingDates?.examDate
          ? new Date(e.upcomingDates.examDate).getTime()
          : Number.POSITIVE_INFINITY;
      filtered.sort((a, b) => toTime(a) - toTime(b));
    } else if (sortBy === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "difficulty") {
      filtered.sort(
        (a, b) =>
          (difficultyRank[b.difficultyLevel] ?? 0) -
          (difficultyRank[a.difficultyLevel] ?? 0)
      );
    }

    setFilteredExams(filtered);
  };

  const handleFilterChange = (filterType: keyof FilterState, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      category: "All Categories",
      type: "All Types",
      state: "All India",
      education: "All Levels",
      search: "",
      mode: "All Modes",
      difficulty: "All Levels",
    });
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.category !== "All Categories") count++;
    if (filters.type !== "All Types") count++;
    if (filters.state !== "All India") count++;
    if (filters.education !== "All Levels") count++;
    if (filters.search !== "") count++;
    if (filters.mode !== "All Modes") count++;
    if (filters.difficulty !== "All Levels") count++;
    return count;
  };

  return (
    <div className="exam-page">
      {/* Header Section */}
      <div className="exam-header">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="hero-badge">
              <span className="hero-badge-text">🇮🇳 India's #1 Exam Portal</span>
            </div>
            <h1 className="exam-title">
              Discover Your Dream Career
              <span className="title-highlight"> Through Perfect Exams</span>
            </h1>
            <p className="exam-subtitle">
              Access 500+ competitive exams, entrance tests, and government job
              opportunities.
              <strong> Your success story starts here!</strong>
            </p>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="stat-number">2.5M+</span>
                <span className="stat-label">Students</span>
              </div>
              <div className="hero-stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Exams</span>
              </div>
              <div className="hero-stat">
                <span className="stat-number">95%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="search-container">
            <div className="search-wrapper">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search exams, conducting bodies, or categories..."
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="search-input"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`filter-toggle ${showFilters ? "active" : ""}`}
            >
              <Filter size={20} />
              Filters
              {getActiveFilterCount() > 0 && (
                <span className="filter-count">{getActiveFilterCount()}</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Highlights Section */}
      <ExamHighlights />

      {/* Results Section */}
      <div className="results-section">
        <div className="container mx-auto px-4">
          <div className="results-header">
            <h2 className="results-title">
              {filteredExams.length} Exam{filteredExams.length !== 1 ? "s" : ""}{" "}
              Found
            </h2>
            <div className="results-info">
              {getActiveFilterCount() > 0 && (
                <button onClick={clearAllFilters} className="clear-filters">
                  Clear all
                </button>
              )}
            </div>
          </div>

          {/* Results Toolbar: search, filters, sort */}
          <div className="results-toolbar">
            <div className="results-search">
              <Search size={16} className="results-search-icon" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                placeholder="Search exams or bodies"
              />
            </div>
            <button
              className={`results-filter-btn ${showFilters ? "active" : ""}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={16} />
              Filters
              {getActiveFilterCount() > 0 && (
                <span className="results-filter-count">
                  {getActiveFilterCount()}
                </span>
              )}
            </button>
            <div className="results-sort">
              <ArrowUpDown size={16} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="relevance">Relevance</option>
                <option value="popularity">Popularity</option>
                <option value="examDate">Exam date</option>
                <option value="name">Name A–Z</option>
                <option value="difficulty">Difficulty (High→Low)</option>
              </select>
            </div>
          </div>

          {/* Filter Section: sits directly below the toolbar */}
          {showFilters && (
            <FilterSection
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={clearAllFilters}
              categories={categories}
              examTypes={examTypes}
              states={states}
              educationLevels={educationLevels}
            />
          )}

          {/* Marketing: Upcoming Batches CTA */}
          <UpcomingBatchesCTA
            onGateClasses={() => console.log("GATE Classes CTA clicked")}
            onRegister={() => console.log("Register / Enquire CTA clicked")}
            onConsult={() => console.log("Free Consultation CTA clicked")}
          />

          {/* Exam Cards */}
          <ExamCards exams={filteredExams} />

          {filteredExams.length === 0 && (
            <div className="no-results">
              <div className="no-results-content">
                <Search size={48} className="no-results-icon" />
                <h3>No exams found</h3>
                <p>
                  Try adjusting your filters or search terms to find more exams.
                </p>
                <button onClick={clearAllFilters} className="reset-filters-btn">
                  Reset All Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExamPage;
