import React, { useRef, useState, useEffect } from 'react';
import Icon from '@mdi/react';
import { mdiClose } from '@mdi/js';
import axios from 'axios';

const Dialog = React.forwardRef((props, ref) => {
    const { title, item, roles, onChange, onClose, onSave, onDelete } = props;
    const [openRoles, setOpenRoles] = useState(false);

    const toggleRole = (role) => {
        let updatedRoles = [...(item.roles || [])];
        if (updatedRoles.includes(role)) {
            updatedRoles = updatedRoles.filter((r) => r !== role);
        } else {
            updatedRoles.push(role);
        }
        onChange("roles", updatedRoles);
    };

    return (
        <dialog
            ref={ref}
            style={{
                "--border": title.includes("Delete") ? "#E53935" : "#1E88E5",
            }}
        >
            <div
                style={{
                    width: "450px",
                    display: "grid",
                    flexDirection: "column",
                }}
            >
                {/* Header */}
                <div
                    style={{
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        backgroundColor: title.includes("Delete")
                            ? "#E53935"
                            : "#1E88E5",
                        padding: "12px 20px 12px 20px",
                    }}
                >
                    <div style={{ fontSize: "1.5em" }}>{title}</div>
                    <Icon
                        style={{ cursor: "pointer" }}
                        onClick={onClose}
                        path={mdiClose}
                        size={1}
                    />
                </div>

                {/* Delete Dialog */}
                {title.includes("Delete") ? (
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            padding: "20px",
                        }}
                    >
                        <div
                            style={{
                                padding: "40px",
                                textAlign: "center",
                                fontSize: "20px",
                            }}
                        >
                            Are you sure to delete <b>{item.full_name}</b>?
                        </div>
                        <div style={{ textAlign: "right" }}>
                            <button
                                style={{
                                    "--bg-color": "#43A047",
                                    "--hover-color": "#388E3C",
                                    color: "white",
                                    marginRight: "8px",
                                }}
                                onClick={() => onDelete()}
                            >
                                YES
                            </button>
                        </div>
                    </div>
                ) : (
                    // Form Dialog
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            padding: "20px",
                        }}
                    >
                        {/* Full Name */}
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "4px",
                            }}
                        >
                            <label htmlFor="full_name">
                                Full Name<span style={{ color: "red" }}>*</span>
                            </label>
                            <input
                                type="text"
                                value={item.full_name}
                                onChange={(e) =>
                                    onChange("full_name", e.target.value)
                                }
                            />
                        </div>

                        {/* Email */}
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "4px",
                            }}
                        >
                            <label htmlFor="email_address">
                                Email Address
                                <span style={{ color: "red" }}>*</span>
                            </label>
                            <input
                                type="email"
                                value={item.email_address}
                                onChange={(e) =>
                                    onChange("email_address", e.target.value)
                                }
                            />
                        </div>

                        {/* Roles */}
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "4px",
                                position: "relative",
                            }}
                        >
                            <label htmlFor="roles">
                                Roles<span style={{ color: "red" }}>*</span>
                            </label>

                            <div
                                style={{
                                    border: "1px solid #ccc",
                                    padding: "8px",
                                    borderRadius: "4px",
                                    background: "#fff",
                                    cursor: "pointer",
                                }}
                                onClick={() => setOpenRoles(!openRoles)}
                            >
                                {item.roles && item.roles.length > 0
                                    ? item.roles.join(", ")
                                    : "Select roles"}
                            </div>

                            {openRoles && (
                                <div
                                    style={{
                                        position: "absolute",
                                        top: "100%",
                                        left: 0,
                                        right: 0,
                                        background: "#fff",
                                        border: "1px solid #ccc",
                                        maxHeight: "100px",
                                        overflowY: "auto",
                                        zIndex: 10,
                                    }}
                                >
                                    {roles.map((role) => (
                                        <label
                                            key={role}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                paddingLeft: "8px",
                                                paddingRight: "8px",
                                                cursor: "pointer",
                                            }}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={item.roles?.includes(role) || false}
                                                onChange={(e) => {
                                                    toggleRole(role)
                                                }}
                                                style={{ marginRight: "8px" }}
                                            />
                                            {role}
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Save Button */}
                        <div style={{ marginTop: "20px" }}>
                            <button style={{
                                "--bg-color": "#43A047",
                                "--hover-color": "#388E3C",
                                color: "white",
                                width: "100%",
                            }}
                                onClick={() => onSave(item)}
                            >
                                Save
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </dialog>
    );
});

const Table = React.forwardRef((props, ref) => {
    const { items, openDialog } = props;

    return (
        <table>
            <thead>
                <tr>
                    <th>Full Name</th>
                    <th>Email Address</th>
                    <th>Roles</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {items.length > 0 ? (
                    items.map((user, index) => (
                        <tr key={index}>
                            <td>{user.full_name}</td>
                            <td>{user.email_address}</td>
                            <td>
                                <div>
                                    {user.roles.map((role, roleIndex) => (
                                        <li key={roleIndex}>{role}</li>
                                    ))}
                                </div>
                            </td>
                            <td>
                                <button style={{
                                    "--bg-color": "#43A047",
                                    "--hover-color": "#388E3C",
                                    color: "white",
                                    marginRight: "8px"
                                }} onClick={() => openDialog("Edit user", user)}>
                                    Edit
                                </button>
                                <button style={{
                                    "--bg-color": "#E53935",
                                    "--hover-color": "#D32F2F",
                                    color: "white"
                                }} onClick={() => openDialog("Delete user", user)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    )))
                    :
                    (
                        <tr>
                            <td colSpan={4} style={{textAlign: "center"}}>
                                <h5>No data available</h5>
                            </td>
                        </tr>
                    )
                }
            </tbody>
        </table>
    );
});

const Home = () => {
    const roleData = ["Author", "Editor", "Subscriber", "Administrator"];
    const [roles, setRoles] = useState(roleData);

    const [users, setUsers] = useState([]);

    const dialogRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const [item, setItem] = useState({ full_name: "", email_address: "", roles: [] });
    const [titleStatus, setTitleStatus] = useState("");

    useEffect(() => {
        handleGetUser();
    }, []);

    useEffect(() => {
        if (isOpen) {
            dialogRef.current.showModal();
        } else {
            dialogRef.current.close();
        }
    }, [isOpen]);

    const handleOpenDialog = (title, user) => {
        setIsOpen(true);
        setTitleStatus(title);
        setItem(user);
    };
    const handleCloseDialog = () => {
        setIsOpen(false);
        setTitleStatus("")
        setItem({ full_name: "", email_address: "", roles: [] });
    };

    const handleChangeUser = (field, value) => {
        setItem((prev) => ({ ...prev, [field]: value }));
    };

    //* **************************************** API's ****************************************
    const handleGetUser = async () => {
        const result = await axios.get('api/users');
        setUsers(result.data.users);
    };

    const handleSaveUser = async () => {
        try {
            if (titleStatus === 'Add user') {
                const result = await axios.post('api/users', item);
                alert(result.data.message);
            } else {
                const result = await axios.put('api/users/' + item.id, item);
                alert(result.data.message);
            }
            handleCloseDialog();
            handleGetUser();
        } catch (error){
            let message = '';
            for (let err in error.response.data.errors) {
                message += "* " + error.response.data.errors[err] + "\n"
            }
            alert(message);
        }
    };

    const handleDeleteUser = async () => {
        try {
            const result = await axios.delete('api/users/' + item.id, item);
            alert(result.data.message);
            handleCloseDialog();
            handleGetUser();
        } catch (error) {
            let message = '';
            for (let err in error.response.data.errors) {
                message += "* " + error.response.data.errors[err] + "\n"
            }
            alert(message);
        }
    };

    return (
        <div style={{maxWidth: "100%", display: "flex", flexDirection: "column", gap: "8px"}}>
            <div style={{fontSize: "1.5em", textAlign: "center"}}>List of Users</div>
            <div>
                <button style={{
                    display: "flex",
                    alignItems: "center",
                    "--bg-color": "#1E88E5",
                    "--hover-color": "#1976D2",
                    color: "white"
                }} onClick={() => handleOpenDialog("Add user", item)}>
                    <span>Add user</span>
                </button>
            </div>
            <div>
                <Dialog
                    ref={dialogRef}
                    title={titleStatus}
                    item={item}
                    roles={roles}
                    onChange={handleChangeUser}
                    onSave={handleSaveUser}
                    onClose={handleCloseDialog}
                    onDelete={handleDeleteUser}
                ></Dialog>
            </div>
            <div>
                <Table
                    items={users}
                    openDialog={handleOpenDialog}
                ></Table>
            </div>
        </div>
    );
}

export default Home;
