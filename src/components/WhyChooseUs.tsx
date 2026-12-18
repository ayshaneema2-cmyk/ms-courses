import {
  WHY_CHOOSE_US_ROW_1,
  WHY_CHOOSE_US_ROW_2,
  type FeatureCardItem,
} from '../data/landingData';

interface FeatureCardProps {
  item: FeatureCardItem;
  variant: 'tall' | 'compact';
}

function FeatureCard({ item, variant }: FeatureCardProps) {
  return (
    <article className={`feature-card feature-card--${variant}`}>
      <div className="feature-card-header">
        <h3 className="feature-card-title">{item.title}</h3>
        <p className="feature-card-subtitle">{item.subText}</p>
      </div>
      <p className="feature-card-body">{item.text}</p>
    </article>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="why-choose-section" data-node-id="84:3877">
      <div className="section-container">
        <div className="section-header" data-node-id="84:3878">
          <h2 className="section-title" data-node-id="84:3879">
            Why Choose Us
          </h2>
          <p className="section-subtitle section-subtitle--wide" data-node-id="84:3880">
            Expert guidance, personalized learning, and a proven approach to help every student
            understand concepts, build confidence, and achieve better results.
          </p>
        </div>

        <div className="features-rows" data-node-id="84:3881">
          <div className="features-grid" data-node-id="84:3882">
            {WHY_CHOOSE_US_ROW_1.map((item) => (
              <FeatureCard key={item.id} item={item} variant="tall" />
            ))}
          </div>
          <div className="features-grid" data-node-id="84:3887">
            {WHY_CHOOSE_US_ROW_2.map((item) => (
              <FeatureCard key={item.id} item={item} variant="compact" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
