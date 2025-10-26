import stories from "../data/successStories";
import "./SuccessStories.css";

function SuccessStories() {
  return (
    <div className="stories-container">
      <h2>🌟 Success Stories</h2>
      <p>Real journeys. Real inspiration. See how others made it.</p>

      <div className="stories-grid">
        {stories.map((story) => (
          <div key={story.id} className="story-card">
            <img src={story.image} alt={story.name} className="story-img" />
            <div className="story-content">
              <h3>{story.name}</h3>
              <p className="career">{story.career}</p>
              <p className="background">{story.background}</p>
              <blockquote>"{story.quote}"</blockquote>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SuccessStories;
