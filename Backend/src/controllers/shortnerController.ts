/**
 * @swagger
 * /shorten:
 *   post:
 *     summary: Encurta uma URL
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - url
 *             properties:
 *               url:
 *                 type: string
 *                 example: https://www.google.com
 *     responses:
 *       201:
 *         description: URL encurtada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 shortUrl:
 *                   type: string
 *       400:
 *         description: URL inválida
 *       500:
 *         description: Erro interno
 */


import Service from "../services/shortnerService";

export async function postUrl(req:any, res:any) {
  try {
    const shortUrl = await Service.shorten(req.body.url);
    res.status(201).send({ shortUrl: shortUrl });
  }
  catch (error:Error | any) {
    if (error.message === "Invalid URL") res.status(400).send({ error: error.message });
    else res.status(500).send({ error: error.message || "An error occurred" });
  }
}

export function getUrl(req:any, res:any) {
  // Implementação futura
}