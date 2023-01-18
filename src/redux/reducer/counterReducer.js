//Initialize
const init = {count: 0}

const counterReducer = (state = init, action) => {
    if (action.type === 'add') {
        console.log('Added')
        return {
            ...state,
            count: state.count + 1
        }
    }
    if (action.type === 'reduce') {
        return {
            ...state,
            count: state.count - 1
        }
    }
    return state;
}

export default counterReducer;
