import { getAllModels } from "../lib/models"
import { model } from "../typs";

export default async function ModelsPage() {
    const models = await getAllModels();
  return (
    models.map((model: model) => <p key={model.id}>{model.name}</p>)
  )
}
