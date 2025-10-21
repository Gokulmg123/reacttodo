import React from 'react';

const LessonList = ({ lessons, userProgress, onLessonSelect, translations }) => {
  return (
    <div className="lesson-section">
      <h2>{translations?.lessons || "Lessons"}</h2>
      <div className="lesson-list">
        {lessons.map(lesson => (
          <div
            key={lesson.id}
            className={`lesson-card ${userProgress[lesson.id] ? 'completed' : ''}`}
            onClick={() => onLessonSelect(lesson)}
          >
            <div className="lesson-header">
              <div>
                <h3 className="lesson-title">{lesson.title}</h3>
                <span className="lesson-duration">{lesson.duration}</span>
              </div>
              <span className="lesson-level">{lesson.level}</span>
            </div>
            <p className="lesson-description">{lesson.description}</p>
            <div className="vocabulary-section">
              <strong>{translations?.vocabulary || "Vocabulary"}:</strong>
              <div className="vocabulary-list">
                {lesson.vocabulary.map((word, index) => (
                  <span key={index} className="vocab-item">{word}</span>
                ))}
              </div>
            </div>
            {userProgress[lesson.id] && (
              <div className="completion-badge">
                ✅ {translations?.completed || "Completed"}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonList;