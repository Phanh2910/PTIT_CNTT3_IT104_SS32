type Action={
    type: string
    payload: {
        id: number,
        name: string,
        email: string
    }
}



const intialState={
    user: [{
        id: 1,
        name: "Nguyễn Văn A",
        email: "nguyenvana@gmail.com",
    },
    {
        id: 2,
        name: "Nguyễn Văn B",
        email: "nguyenvana@gmail.com"
    }
]
}

export const reducerUser = (state = intialState, action: Action) => {
    switch (action.type) {
        case 'ADD_USER':
            return {...state, user: [...state.user, action.payload]};
        default:
            return state;
    }
}