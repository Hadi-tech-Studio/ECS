import React from 'react';
import { ExamSession } from './ExamSession';

export interface ExamShellPreviewProps {
  onExitToPlatform?: () => void;
}

export const ExamShellPreview: React.FC<ExamShellPreviewProps> = ({ onExitToPlatform }) => {
  return <ExamSession onExitToPlatform={onExitToPlatform} />;
};
