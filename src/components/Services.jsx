// Services.tsx
import { Truck, Ship, Plane } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Plane className="w-10 h-10 text-white" />,
      title: "DOOR-TO-DOOR AIR CARGO",
      description:
        "Our door-to-door Air Cargo Service provides end-to-end delivery, from pick-up at your location to final delivery at your recipient’s doorstep through the air. We largely operate by taking couriers from Saudi Arabia to India, Pakistan, Bangladesh, Sri Lanka, the Philippines, Nepal and other countries.",
      bg: "bg-orange-500",
    },
    {
      icon: <Ship className="w-10 h-10 text-white" />,
      title: "DOOR-TO-DOOR SHIP CARGO",
      description:
        "We offer door-to-door Ship Cargo and Courier Service providing end-to-end delivery from Saudi Arabia to India, Pakistan, Bangladesh, Sri Lanka, Philippines, Nepal and other countries.",
      bg: "bg-blue-700",
    },
    {
      icon: <Truck className="w-10 h-10 text-white" />,
      title: "AIRPORT-TO-AIRPORT CARGO",
      description:
        "Airport-to-airport cargo service offers a cost-effective and efficient way to transport goods over long distances, with reliable scheduling and secure handling. Best for customers who can arrange for transportation of their cargo to and from the airports.",
      bg: "bg-orange-500",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Our Services</h2>
        <p className="text-gray-500 italic mt-2">A leader by all means.</p>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-xl p-6 text-left hover:shadow-xl transition"
            >
              <div
                className={`${service.bg} w-14 h-14 flex items-center justify-center rounded-lg mb-4`}
              >
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
