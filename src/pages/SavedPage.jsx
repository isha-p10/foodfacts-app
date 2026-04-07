import { useSelector, useDispatch } from 'react-redux'
import { removeItem } from '../store/savedSlice'

function SavedPage() {
  const dispatch = useDispatch()
  const savedItems = useSelector(state => state.saved.items)

  // replace all references to `saved` with `savedItems`
  // replace all references to `dispatch({ type: 'REMOVE', id })` 
  // with dispatch(removeItem(id))
}