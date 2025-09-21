
type Action={
    type: string;
}

const intialState = {
    counter: 0
}
export const reducerCounter = (state = intialState, action: Action) => {
  switch (action.type) {
    case 'INCREMENT':
        return {...state, counter: state.counter+1};
    case 'DECREMENT':
        return {...state, counter: state.counter-1};
    default:
        return state;
  }
}