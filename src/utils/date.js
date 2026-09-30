import { menu } from '../assets/data/restaurantMenu';

export const getCurrentWeekKey = (menuData = menu) => {
  const { cycleWeeks, cycleStart } = menuData;

  const [year, month, day] = cycleStart.split('-').map(Number);
  const startDate = new Date(year, month - 1, day);

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffDays = Math.round((today - startDate) / (1000 * 60 * 60 * 24));
  const weeksElapsed = Math.floor(diffDays / 7);

  const weekInCycle = (((weeksElapsed % cycleWeeks) + cycleWeeks) % cycleWeeks) + 1;
  const key = `week${weekInCycle}`;
  return menuData[key] ? key : 'week1';
};
