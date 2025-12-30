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

/**
 * @swagger
 * /{shortKey}:
 *   get:
 *     summary: Redireciona para a URL original
 *     tags:
 *       - Shortener
 *     parameters:
 *       - in: path
 *         name: shortKey
 *         required: true
 *         schema:
 *           type: string
 *         example: abc123
 *     responses:
 *       302:
 *         description: Redirecionamento para a URL original
 *       404:
 *         description: URL não encontrada
 *       500:
 *         description: Erro interno
 */

/**
 * @swagger
 * /all:
 *   get:
 *     summary: Seleciona todas as URLs encurtadas
 *     tags:
 *       - Shortener
 *     responses:
 *       200:
 *         description: Redirecionamento para a URL original
 *       404:
 *         description: URL não encontrada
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

export async function getUrl(req:any, res:any) {
  try {
    const originalUrl = await Service.resolve(req.params.shortKey.toString());
    res.redirect(originalUrl);
  }
  catch (error:Error | any) {
    if (error.message === "URL not found") res.status(404).send({ error: error.message });
    else res.status(500).send({ error: error.message || "An error occurred" });
  }
}

export async function getAll(req:any, res:any) {
  try {
    const urls = await Service.getAll();
    res.status(200).send({ urls: urls });
  }
  catch (error:Error | any) {
    res.status(500).send({ error: error.message || "An error occurred" });
  }
} 