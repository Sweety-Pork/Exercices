export const ACTIONS = {
    ADD: "addProduct",
    DELETE: "deleteProduct",
    EMPTY: "emptyCart",
};
export default function reducer(state, action) {
    switch (action.type) {
        case ACTIONS.ADD:
        case ACTIONS.DELETE:
        case ACTIONS.EMPTY:
        default:
            return state;
    }
}