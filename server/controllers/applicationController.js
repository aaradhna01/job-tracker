import { Application } from '../models/index.js';

const pick = ({ company, role, status, appliedDate, notes }) => ({ company, role, status, appliedDate, notes });
const mine = (req) => Application.findOne({ where: { id: Number(req.params.id) || 0, userId: req.userId } });
const notFound = (res) => res.status(404).json({ message: 'Application not found' });

export async function list(req, res, next) {
  try {
    res.json(await Application.findAll({ where: { userId: req.userId }, order: [['appliedDate', 'DESC']] }));
  } catch (err) { next(err); }
}

export async function create(req, res, next) {
  try {
    res.status(201).json(await Application.create({ ...pick(req.body), userId: req.userId }));
  } catch (err) { next(err); }
}

export async function update(req, res, next) {
  try {
    const item = await mine(req);
    if (!item) return notFound(res);
    res.json(await item.update(pick(req.body)));
  } catch (err) { next(err); }
}

export async function remove(req, res, next) {
  try {
    const item = await mine(req);
    if (!item) return notFound(res);
    await item.destroy();
    res.status(204).end();
  } catch (err) { next(err); }
}