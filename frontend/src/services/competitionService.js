import { mockCompetitions } from '../data/mockCompetitions';

const delay = (value, ms = 300) => new Promise(resolve => setTimeout(() => resolve(value), ms));

export const competitionService = {
  getAll: () => delay(mockCompetitions),
  getById: id => delay(mockCompetitions.find(item => item.id === Number(id))),
};
