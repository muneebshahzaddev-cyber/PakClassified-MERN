import React, { useEffect, useState, useContext } from 'react';
import { Col, Container, Row, Card, CardBody, Button, Modal, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import Swal from "sweetalert2";
import { profileContext } from '../context/ProfileContext';

const ViewProfile = () => {
    const navigate = useNavigate();
    const [ads, setAds] = useState([]);
    const { setProfilead } = useContext(profileContext);
    const user = JSON.parse(localStorage.getItem("user"));

    // Edit Modal States (Ads)
    const [showEdit, setShowEdit] = useState(false);
    const [editData, setEditData] = useState({});

    // Edit Modal States (User)
    const [showUserEdit, setShowUserEdit] = useState(false);
    const [userData, setUserData] = useState(user || {});

    useEffect(() => {
        if (user && user._id) {
            fetch(`http://localhost:3000/api/advertisment/user/${user._id}`)
                .then(res => res.json())
                .then(data => setAds(data))
                .catch(err => console.error("Error fetching user ads:", err));
        }
    }, [user?._id]);

    if (!user) {
        return <p className='text-danger'>User not logged in</p>;
    }

    const handelLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
        Swal.fire("Logout successfully", "", "success");
        window.location.reload();
    };

    const handleDelete = async (adId) => {
        if (!window.confirm("Are you sure you want to delete this ad?")) return;

        try {
            const res = await fetch(`http://localhost:3000/api/advertisment/${adId}`, {
                method: "DELETE"
            });

            if (res.ok) {
                setAds(prevAds => prevAds.filter(ad => ad._id !== adId));
                Swal.fire({ icon: "success", title: "Deleted Successfully" });
            } else {
                const errorMsg = await res.text();
                console.error(`Failed: ${res.status} - ${errorMsg}`);
                alert("Failed to delete advertisement");
            }
        } catch (err) {
            console.error(err);
            alert("Error deleting advertisement");
        }
    };

    // Fetch single ad data for edit
 
    const handleEditClick = async (adId) => {
        try {
            const res = await fetch(`http://localhost:3000/api/advertisment/${adId}`)
            const data = await res.json();
            setEditData(data);
            setShowEdit(true)
        } catch (error) {
            console.error("Error fetching ad for edit:", error);
        }


    }
    // Save updated ad
    const handleSaveEdit = async () => {
        try {
            const res = await fetch(`http://localhost:3000/api/advertisment/${editData._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(editData)
            });

            if (res.ok) {
                setAds(prevAds => prevAds.map(ad => ad._id === editData._id ? editData : ad));
                setShowEdit(false);
                Swal.fire({ icon: "success", title: "Updated Successfully" });
            } else {
                const errorMsg = await res.text();
                console.error(`Failed: ${res.status} - ${errorMsg}`);
            }
        } catch (error) {
            console.error("Error updating ad:", error);
        }
    };

    // Save updated user profile
    const handleSaveUserEdit = async () => {
        try {
            const res = await fetch(`http://localhost:3000/api/user/${userData._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userData)
            });

            if (res.ok) {
                const updatedUser = await res.json();
                localStorage.setItem("user", JSON.stringify(updatedUser));
                setUserData(updatedUser);
                setShowUserEdit(false);
                Swal.fire({ icon: "success", title: "Profile Updated Successfully" });
            } else {
                const errorMsg = await res.text();
                console.error(`Failed: ${res.status} - ${errorMsg}`);
            }
        } catch (error) {
            console.error("Error updating user:", error);
        }
    };

    return (
        <>
            <Container fluid>
                <Row>
                    <div className='background d-flex align-items-center mb-3' style={{ paddingLeft: '5rem' }}>
                        <h2 className='text-white fw-bold fs-1'>User Dashboard</h2>
                    </div>

                    {/* Left Side Profile Info */}
                    <Col className='col-lg-3 col-md-6 col-sm-12 col-12 mb-3  '>
                        <Card>
                            <CardBody>
                                <div className='text-center'>
                                    <img src={user.User_img || "/default-avatar.png"} style={{ width: "50%" }} alt="" />
                                    <h4 className='text-success'>{user.Name}</h4>
                                    <hr className='text-success' />
                                </div>
                                <p><b>Email:</b> {user.Email}</p>
                                <p><b>Contact Number:</b> {user.ContactNumber}</p>
                                <p><b>Birth Date:</b> {user.DOB}</p>
                                <div>
                                    <button className='btn btn-success' onClick={() => setShowUserEdit(true)}>Edit Info</button>
                                    <button onClick={handelLogout} className='btn btn-primary ms-2'>Logout</button>
                                </div>
                            </CardBody>
                        </Card>
                    </Col>

                    {/* Right Side Ads List */}
                    <Col className='col-lg-9 col-md-6 col-sm-12 col-12 '>
                        <h3 className='mb-3 text-success fw-bold'>Posted Advertisements</h3>
                        <Row>
                            {ads.length > 0 ? (
                                ads.map(ad => (
                                    <Col key={ad._id} className='mb-5 col-12'>
                                        <Card className='pt-3 pb-5 px-3'>
                                            <Row>
                                                <Col className='col-md-4 col-sm-12 col-12'>
                                                    <img src={ad.Img} alt={ad.Title} style={{ width: "100%", objectFit: "cover" }} />
                                                </Col>
                                                <Col className='col pt-0 mt-sm-0 mt-3 ps-sm-0 ps-0'>
                                                    <CardBody className='pt-0'>
                                                        <h5>{ad.Name}</h5>
                                                        <p>{ad.Description?.slice(0, 60)}...</p>
                                                        <p><b>Price:</b> {ad.Price} PKR</p>
                                                        <div className='d-flex gap-3'>
                                                            <Button onClick={() => handleDelete(ad._id)} className='btn btn-danger'>Delete</Button>
                                                            <Button onClick={() => handleEditClick(ad._id)} className='btn btn-warning'>Edit</Button>
                                                            <Link to={'/profileAdvertisment'} className='btn btn-info' onClick={() => {
                                                                setProfilead(ad._id);
                                                                localStorage.setItem("profilead", JSON.stringify(ad));
                                                            }}>View More</Link>
                                                        </div>
                                                    </CardBody>
                                                </Col>
                                            </Row>
                                        </Card>
                                    </Col>
                                ))
                            ) : (
                                <p className='text-muted'>No advertisements posted yet.</p>
                            )}
                        </Row>
                    </Col>
                </Row>
            </Container>

            {/* Edit Ad Modal */}
            <Modal show={showEdit} onHide={() => setShowEdit(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Advertisement</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Title</Form.Label>
                            <Form.Control
                                type="text"
                                value={editData.Name || ""}
                                onChange={(e) => setEditData({ ...editData, Name: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                value={editData.Description || ""}
                                onChange={(e) => setEditData({ ...editData, Description: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Price</Form.Label>
                            <Form.Control
                                type="number"
                                value={editData.Price || ""}
                                onChange={(e) => setEditData({ ...editData, Price: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Image URL</Form.Label>
                            <Form.Control
                                type="text"
                                value={editData.Img || ""}
                                onChange={(e) => setEditData({ ...editData, Img: e.target.value })}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowEdit(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleSaveEdit}>Save Changes</Button>
                </Modal.Footer>
            </Modal>

            {/* Edit User Modal */}
            <Modal show={showUserEdit} onHide={() => setShowUserEdit(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Profile</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Name</Form.Label>
                            <Form.Control
                                type="text"
                                value={userData.Name || ""}
                                onChange={(e) => setUserData({ ...userData, Name: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                value={userData.Email || ""}
                                onChange={(e) => setUserData({ ...userData, Email: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Contact Number</Form.Label>
                            <Form.Control
                                type="text"
                                value={userData.ContactNumber || ""}
                                onChange={(e) => setUserData({ ...userData, ContactNumber: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Birth Date</Form.Label>
                            <Form.Control
                                type="date"
                                value={userData.DOB || ""}
                                onChange={(e) => setUserData({ ...userData, DOB: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Profile Image URL</Form.Label>
                            <Form.Control
                                type="text"
                                value={userData.User_img || ""}
                                onChange={(e) => setUserData({ ...userData, User_img: e.target.value })}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowUserEdit(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleSaveUserEdit}>Save Changes</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default ViewProfile;
