import { Col, Container, Form, Row, Table } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux";
import { changeUserRole, changeUserStatus } from "../redux/userSlice";
import { toast } from "react-toastify";

const ListUsers = () => {
    const { users } = useSelector((state) => state.userState);
    const dispatch = useDispatch();

    const handleRoleChange = (e, id) => {

        dispatch(changeUserRole({ id, role: e.target.value }));
        toast.success("User role updated")
    }

    const handleUserStatusChange = (userId)=>{
        dispatch(changeUserStatus(userId));
        toast.success("User status updated");
    }

    return (
        <Container className="mt-4">
            <Row>
                <Col>
                    <h4>
                        List Users
                    </h4>
                </Col>
            </Row>
            {users.length > 0 ? (
                <Row>
                    <Col>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user, i) => (
                                    <tr key={i}>
                                        <td>
                                            {i + 1}
                                        </td>
                                        <td>
                                            {user.fullName}
                                        </td>
                                        <td>
                                            {user.email}
                                        </td>
                                        <td>
                                            <Form.Select
                                                defaultValue={user.role}
                                                onChange={(event) => handleRoleChange(event, user.id)}
                                            >
                                                <option value="admin">Admin</option>
                                                <option value="seller">Seller</option>
                                                <option value="user">User</option>
                                            </Form.Select>
                                        </td>
                                        <td>
                                            <Form.Check // prettier-ignore
                                                defaultChecked={user.status === true ? true : false}
                                                type="switch"
                                                label={user.status ? "Active" : "Inactive"}
                                                onChange={()=>handleUserStatusChange(user.id)}
                                            />
                                            
                                        </td>
                                    </tr>
                                ))}

                            </tbody>
                        </Table>
                    </Col>
                </Row>
            ) : (
                <Row>
                    <Col className="text-center mt-4">
                        <h4>
                            Users not found!
                        </h4>
                    </Col>
                </Row>
            )}

        </Container>
    )
}

export default ListUsers;