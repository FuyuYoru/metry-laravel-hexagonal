import { RootState } from '@app/store/rootStore';

export const selectUsersByFilter = (state: RootState, filterKey: string) => {
  const data = state.users.lists[filterKey] || [];
  return data.ids.map(id => state.users.entities[id]);
};
