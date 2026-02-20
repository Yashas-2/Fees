import React from 'react';

interface DateTimeDisplayProps {
  dateString: string;
}

const DateTimeDisplay: React.FC<DateTimeDisplayProps> = ({ dateString }) => {
  const date = new Date(dateString);

  const formattedDate = date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return <span>{`${formattedDate}, ${formattedTime}`}</span>;
};

export default DateTimeDisplay;
