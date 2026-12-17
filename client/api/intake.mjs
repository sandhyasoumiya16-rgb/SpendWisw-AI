import { handleIntake } from '../server/intakeHandler.mjs'

export default async function handler(request, response) {
  await handleIntake(request, response)
}
