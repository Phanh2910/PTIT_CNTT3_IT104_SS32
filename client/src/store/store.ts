import { combineReducers, createStore } from 'redux';
import userReducer from '../components/b1/Profile';  
import userList from '../components/b2/userList';
import randomReducer from '../components/b4/random';
import changeTheme from '../components/b6/changeTheme';
import state from '../components/b5/state';


const rootReducer = combineReducers({
  user: userReducer,
  users: userList,
  random: randomReducer,
  changeTheme: changeTheme,
  state: state,
});

export const store = createStore(rootReducer);

export type RootState = ReturnType<typeof rootReducer>;

export default store;
