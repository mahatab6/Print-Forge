import modelsData from '../data/models.json'
import { model } from '../typs'

export async function getAllModels() {
    return modelsData
}

export async function getModelsById(id: string | number ): Promise<model> {
    const findData = modelsData.find(
        (model: model) => model.id.toString() === id.toString())

        if (!findData) {
    throw new Error(`Model with id ${id} not found`)
  }
  return findData
    
}