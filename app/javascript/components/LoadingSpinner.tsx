import React from "react";

type LoadingSpinnerProps = {
  loading: boolean
};

export default function LoadingSpinner({ loading }: LoadingSpinnerProps) {
  if(loading) {
    return(
      <div className="loading-container" data-testid='loading-container'>
        <span className="loading"/>
      </div>
    )
  }
};