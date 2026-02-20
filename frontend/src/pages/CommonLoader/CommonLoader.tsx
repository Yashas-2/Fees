import React, { useEffect, useState } from "react";
import "./CommonLoader.css";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

interface CommonLoaderProps {
  message?: string;
  show: boolean;
}

const CommonLoader: React.FC<CommonLoaderProps> = ({ message = "Loading", show }) => {
  return (
    <Dialog open={show} onOpenChange={() => {}}>
      <DialogContent hideCloseButton className="max-w-md border-none bg-transparent shadow-none p-0">
        <div className="loader-box">
          <div className="loader-spinner" />
          <div className="loader-text">{message}... Please wait</div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CommonLoader;
