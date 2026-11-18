import listUsers from "./users.service"

export default function getUsers(req, res) {
  const users = listUsers();
  res.json({users});
}
