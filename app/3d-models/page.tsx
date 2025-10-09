import Link from "next/link";
import { getAllModels } from "../lib/models";
import { model } from "../typs";


export default async function ModelsPage() {
  const models = await getAllModels();

  return (
    <div className="grid grid-cols-3 gap-5">
      {models.map((model: model) => (
        <div key={model.id}>
          <img src={model.image} alt={model.name} />
          <h1 className="text-2xl font-bold">{model.name}</h1>
          <p>{model.description}</p>
          <Link href={`/3d-models/${model.id}`}>Learn more..</Link>
        </div>
      ))}
    </div>
  );
}
