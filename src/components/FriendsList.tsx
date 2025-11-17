import { type friendDetails } from "../utils/data"
import Friend from "./Friend"

type FriendsListProps = {
  friends: friendDetails[]
  onSelection: (friend: friendDetails) => void
  selectedFriend: friendDetails | null
}

const FriendsList = ({
  friends,
  onSelection,
  selectedFriend,
}: FriendsListProps) => {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          selectedFriend={selectedFriend}
          onSelection={onSelection}
        />
      ))}
    </ul>
  )
}

export default FriendsList
