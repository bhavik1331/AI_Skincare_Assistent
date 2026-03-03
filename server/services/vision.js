/**
 * Face/skin detection using Google Cloud Vision API (optional).
 * Set GOOGLE_APPLICATION_CREDENTIALS in env to enable. Otherwise returns simulated attributes.
 */

let visionClient = null

async function getClient() {
  if (visionClient !== null) return visionClient
  try {
    const vision = await import('@google-cloud/vision')
    visionClient = new vision.ImageAnnotatorClient()
  } catch {
    visionClient = false
  }
  return visionClient
}

function getSimulatedFaceAttributes() {
  return {
    detectionConfidence: 0.9,
    skinShine: Math.random() > 0.5 ? 'medium' : 'low',
    texture: 'smooth',
    simulated: true,
  }
}

export async function detectFaceAttributes(imageBase64) {
  const client = await getClient()
  if (!client) return getSimulatedFaceAttributes()

  try {
    const buffer = Buffer.from(imageBase64.replace(/^data:image\/\w+;base64,/, ''), 'base64')
    const [result] = await client.faceDetection(buffer)
    const faces = result?.faceAnnotations || []

    if (faces.length === 0) return getSimulatedFaceAttributes()

    const face = faces[0]
    const attrs = {}
    if (face.detectionConfidence != null) attrs.detectionConfidence = face.detectionConfidence
    if (face.joyLikelihood) attrs.joyLikelihood = face.joyLikelihood
    if (face.underExposedLikelihood) attrs.underExposedLikelihood = face.underExposedLikelihood
    if (face.blurredLikelihood) attrs.blurredLikelihood = face.blurredLikelihood
    attrs.skinShine = 'medium'
    return { ...getSimulatedFaceAttributes(), ...attrs }
  } catch (err) {
    console.warn('Vision API error:', err.message)
    return getSimulatedFaceAttributes()
  }
}
