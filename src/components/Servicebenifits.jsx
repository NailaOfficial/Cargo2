// components/ServiceBenefits.tsx
import React from "react";

type BenefitCardProps = {
  icon: (cls: string) => React.ReactNode;
  title: string;
  text: string;
};

const BenefitCard: React.FC<BenefitCardProps> = ({ icon, title, text }) => (
  <div className="flex items-start space-x-4">
    <div className="text-[#20c997] text-3xl">{icon("h-8 w-8")}</div>
    <div>
      <h4 className="font-semibold text-slate-800">{title}</h4>
      <p className="text-slate-600 mt-1 text-sm">{text}</p>
    </div>
  </div>
);

const ServiceBenefits: React.FC = () => {
  return (
    <section id="benefits" className="relative py-16 bg-white">
      {/* subtle gradient effect top-right */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full opacity-20 blur-2xl"
        style={{ background: "linear-gradient(135deg,#2038ee,#20c997)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-800">
            Service Benefits
          </h3>
          <div
            className="mx-auto mt-3 h-1 w-24 rounded-full"
            style={{ background: "linear-gradient(90deg,#2038ee,#20c997)" }}
          ></div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 text-slate-700">
          <BenefitCard
            icon={(cls) => (
              <svg
                className={cls}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            )}
            title="Fast & Efficient"
            text="We ensure that the delivery of your package arrives on time without any delay."
          />

          <BenefitCard
            icon={(cls) => (
              <svg
                className={cls}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 6-9 12-9 12S3 16 3 10a9 9 0 1118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            )}
            title="Real-time Tracking"
            text="Reliable tracking and real-time updates on your shipment status."
          />

          <BenefitCard
            icon={(cls) => (
              <svg
                className={cls}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8l4 4-4 4-4-4 4-4z" />
              </svg>
            )}
            title="Finest Cargo Handling Service"
            text="Secure and safe handling of your cargo with appropriate insurance coverage."
          />

          <BenefitCard
            icon={(cls) => (
              <svg
                className={cls}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
              </svg>
            )}
            title="Best Customer Service"
            text="Experienced and knowledgeable team to handle any queries or concerns."
          />

          <BenefitCard
            icon={(cls) => (
              <svg
                className={cls}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 7h-9" />
                <path d="M14 17H4" />
                <path d="M5 7l2-3h6l2 3" />
                <path d="M19 17l-2 3H7l-2-3" />
              </svg>
            )}
            title="Customized Service Made Affordable"
            text="Customised solutions to suit your unique cargo needs at a competitive & affordable price."
          />

          <BenefitCard
            icon={(cls) => (
              <svg
                className={cls}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
                <path d="M16 8h4v9a2 2 0 01-2 2H6" />
              </svg>
            )}
            title="Hassle-free Cargo & Couriers"
            text="Wide range of transport options with convenient online booking and payment options."
          />
        </div>
      </div>
    </section>
  );
};

export default ServiceBenefits;
