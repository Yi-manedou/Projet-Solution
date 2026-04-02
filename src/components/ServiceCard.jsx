function ServiceCard({ title, description }) {
  return (
    <div className="bg-white shadow rounded-2xl p-8 max-w-md mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-3">{title}</h2>
      <p className="text-slate-500">{description}</p>
    </div>
  );
}

export default ServiceCard;