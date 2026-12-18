import amsPowerBatchPoster from '../assets/ams-power-batch-poster.png';
import zmsPowerBatchPoster from '../assets/zms-power-batch-poster.png';
import fmsPowerBatchPoster from '../assets/fms-power-batch-poster.png';
import lmsPowerBatchPoster from '../assets/lms-power-batch-poster.png';
import dmsPowerBatchPoster from '../assets/dms-power-batch-poster.png';
import batchesGlow from '../assets/batches-glow.svg';
import { BATCH_CONFIGS, type BatchCourse } from '../data/landingData';

interface LatestBatchesProps {
  batch: BatchCourse;
  onSelectStream: (stream: string) => void;
}

const JUNIOR_BATCHES = [
  {
    code: 'FMS', grade: 'Class 7', highlight: 'Your 7th Journey Starts Here', image: fmsPowerBatchPoster,
    description: 'FMS Power Batch is a focused learning program designed for Class 7 students to build strong concepts, practice effectively, and prepare confidently for exams. With live classes, repeated questions, model exams, prediction sessions, and personalized mentoring, students get structured support throughout their academic journey.',
  },
  {
    code: 'LMS', grade: 'Class 8', highlight: 'Your 8th Journey Starts Here', image: lmsPowerBatchPoster,
    description: 'The LMS Power Batch by MS Solutions is specially designed for Class 8 students to build a strong academic foundation through structured learning, concept-based preparation, and guided support. Help your child improve subject knowledge, develop confidence, and prepare for future academic goals.',
  },
  {
    code: 'DMS', grade: 'Class 9', highlight: 'Your 9th Journey Starts Here', image: dmsPowerBatchPoster,
    description: 'The DMS Power Batch by MS Solutions is specially designed for Class 9 students to strengthen their academic foundation through structured learning, concept-based preparation, and guided support. The programme helps students improve subject knowledge, build confidence, and prepare effectively for future academic challenges.',
  },
];

export default function LatestBatches({ batch, onSelectStream }: LatestBatchesProps) {
  const { code: batchCode, gradeLabel, posterType, posterAlt } = BATCH_CONFIGS[batch];
  const posterImage = posterType === 'zms' ? zmsPowerBatchPoster : amsPowerBatchPoster;

  const handleJoinNow = (grade?: string) => {
    if (grade) onSelectStream(grade);
    const el = document.getElementById('book-seat');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="batches" className="batches-section" data-node-id="84:3892">
      <div className="batches-glow batches-glow-right" aria-hidden="true" data-node-id="84:3893">
        <div className="batches-glow-inner">
          <img src={batchesGlow} alt="" />
        </div>
      </div>

      <div className="batches-glow batches-glow-bottom" aria-hidden="true" data-node-id="84:3897">
        <div className="batches-glow-inner">
          <img src={batchesGlow} alt="" />
        </div>
      </div>

      <div className="section-container batches-content">
        <div className="section-header" data-node-id="84:3894">
          <h2 className="batches-title" data-node-id="84:3895">
            <span>Our Latest Batches are </span>
            <span className="batches-title-live">LIVE</span>
          </h2>
          <p className="batches-subtitle" data-node-id="84:3896">
            Join our latest batches and start your journey towards better preparation and brighter
            results.
          </p>
        </div>

        {batch === 'junior' ? JUNIOR_BATCHES.map((item, index) => (
          <div key={item.code} className={`batches-layout junior-batch-layout ${index % 2 ? 'junior-batch-layout--reverse' : ''}`}>
            <div className="batches-poster-card batches-poster-card--junior">
              <img src={item.image} alt={`${item.code} Power Batch for ${item.grade} students`} className="batches-poster-img" />
            </div>
            <div className="batches-details-col">
              <div className="batches-info-top">
                <h3 className="batches-card-title">{item.code} Power Batch</h3>
                <div className="batches-copy-group">
                  <p className="batches-copy-highlight">{item.highlight}</p>
                  <div className="batches-copy-body"><p>{item.description}</p></div>
                </div>
              </div>
              <div className="batches-info-bottom">
                <p className="batches-tagline">Learn with Purpose. Prepare with Confidence. Perform at Your Best.</p>
                <button type="button" className="batches-join-btn" onClick={() => handleJoinNow(item.grade)}>Join Now</button>
              </div>
            </div>
          </div>
        )) : <div className="batches-layout" data-node-id="84:3898">
          <div
            className={`batches-poster-card ${
              posterType === 'zms' ? 'batches-poster-card--zms' : ''
            }`}
            data-node-id="84:3899"
          >
            <img src={posterImage} alt={posterAlt} className="batches-poster-img" />
          </div>

          <div className="batches-details-col" data-node-id="84:3900">
            <div className="batches-info-top" data-node-id="84:3901">
              <h3 className="batches-card-title" data-node-id="84:3902">
                {batchCode} Power Batch
              </h3>
              <div className="batches-copy-group" data-node-id="84:3903">
                <p className="batches-copy-highlight" data-node-id="84:3904">
                  Your {gradeLabel} Science &amp; Commerce Journey Starts Here
                </p>
                <div className="batches-copy-body" data-node-id="84:3905">
                  <p>
                    {batchCode} Power Batch is a focused learning program designed for {gradeLabel}{' '}
                    Science &amp; Commerce students to build strong concepts, practice effectively,
                    and prepare confidently for exams. With live classes, repeated questions, model
                    exams, prediction sessions, and personalized mentoring, students get structured
                    support throughout their academic journey.
                  </p>
                  <p>
                    Learn at your pace, strengthen your fundamentals, and stay ahead with a clear
                    and consistent study plan. Get the right guidance, regular practice, and
                    confidence you need to achieve your academic goals.
                  </p>
                </div>
              </div>
            </div>

            <div className="batches-info-bottom" data-node-id="84:3906">
              <p className="batches-tagline" data-node-id="84:3908">
                Learn with Purpose. Prepare with Confidence. Perform at Your Best.
              </p>
              <button
                type="button"
                className="batches-join-btn"
                onClick={() => handleJoinNow()}
                data-node-id="84:3909"
              >
                Join Now
              </button>
            </div>
          </div>
        </div>}
      </div>
    </section>
  );
}
