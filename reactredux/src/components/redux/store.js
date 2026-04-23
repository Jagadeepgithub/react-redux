//how to create and provid store
import {createStore,applyMiddleware} from 'redux'

import rootReducer from './rootreducers';
//import {logger} from 'redux-logger'
import {createLogger} from 'redux-logger'
import {thunk} from 'redux-thunk'

const logger = createLogger()
const store = createStore(rootReducer,applyMiddleware(logger,thunk))
//i have to pass my react application in otger files
export default store;

 