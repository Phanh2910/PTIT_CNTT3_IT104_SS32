interface typeAction {
    type: string;
    payload?: number;
}

const intialState = {
    user: {
        id: 1,
        userName: "ᛇᚨᚱᚾᚾ ᚲᛟᚹᛇᚲᛏ",
        gender: "Nam",
        dateBirth: "29/10/2006",
        address: "Quảng Ninh",
    }
}

const userReducer = (state = intialState, action: typeAction) => {
    switch(action.type) {
        case "": return
        default: return state
    }
}

export default userReducer;