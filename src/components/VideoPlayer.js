import React, { useRef, useState } from 'react';

const VideoPlayer = ({ lesson, onComplete, translations }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
    onComplete();
  };

  return (
    <div className="video-player-container">
      <h2>{translations?.currentLesson || "Current Lesson"}: {lesson.title}</h2>
      <div className="video-wrapper">
        <video
          ref={videoRef}
          className="video-element"
          controls
          onEnded={handleVideoEnd}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src={lesson.videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="lesson-info">
        <h3>About this lesson:</h3>
        <p>{lesson.description}</p>
        <div className="vocabulary-section">
          <h4>{translations?.vocabulary || "Vocabulary"}:</h4>
          <div className="vocabulary-list">
            {lesson.vocabulary.map((word, index) => (
              <span key={index} className="vocab-item">{word}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;