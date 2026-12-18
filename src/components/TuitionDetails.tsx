import tuitionClock from '../assets/tuition-clock.svg';
import tuitionMoney from '../assets/tuition-money.svg';
import tuitionBook from '../assets/tuition-book.svg';

export default function TuitionDetails() {
  const scrollToForm = () => {
    const el = document.getElementById('book-seat');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="tuition-details" className="tuition-section" data-node-id="84:3910">
      <div className="section-container">
        <div className="section-header" data-node-id="84:3911">
          <h2 className="section-title" data-node-id="84:3912">
            Tuition Details
          </h2>
          <p className="section-subtitle section-subtitle--wide" data-node-id="84:3913">
            Know more about our course structure and fee details.
          </p>
        </div>

        <div className="tuition-grid" data-node-id="84:3914">
          {/* Duration Card */}
          <article className="tuition-card" data-node-id="84:3915">
            <div className="tuition-watermark tuition-watermark--clock" aria-hidden="true">
              <img src={tuitionClock} alt="" width={143} height={143} />
            </div>
            <h3 className="tuition-card-title">Duration</h3>
            <p className="tuition-card-body">
              Offline sessions begin in April–May and continue through the board examination
              period, while online learning remains available throughout the 15–18 month program.
            </p>
          </article>

          {/* Fee Details Card */}
          <article className="tuition-card" data-node-id="84:3916">
            <div className="tuition-watermark tuition-watermark--money" aria-hidden="true">
              <img src={tuitionMoney} alt="" width={143} height={143} />
            </div>
            <h3 className="tuition-card-title">Fee Details</h3>
            <p className="tuition-card-body">
              For complete details about the course fees, payment plans, and available payment
              options, please{' '}
              <button type="button" className="tuition-inline-link" onClick={scrollToForm}>
                get in touch
              </button>{' '}
              with our team. We’ll be happy to assist you with the right information.
            </p>
          </article>

          {/* Syllabus Card */}
          <article className="tuition-card" data-node-id="84:3917">
            <div className="tuition-watermark tuition-watermark--book" aria-hidden="true">
              <img src={tuitionBook} alt="" width={143} height={143} />
            </div>
            <h3 className="tuition-card-title">Syllabus</h3>
            <p className="tuition-card-body">
              The program covers all major subjects, including English. However, classes for
              additional languages are not offered. Second languages like Arabic, Hindi, Malayalam,
              Urudhu and Sanskrit are also provided .
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
