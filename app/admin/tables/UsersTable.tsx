import React, { useEffect, useState } from 'react';
import { fetchData, putData, postData, deleteData } from '@/app/Components/Data/API';
import Table from './Table';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { buildAiUrl } from '@/app/Utils/api';

const mapUserRecord = (record: any) => ({
    id: record?.userId ?? record?.UserId ?? record?.id ?? '',
    username: record?.username ?? record?.Username ?? '',
    email: record?.email ?? record?.Email ?? '',
    role: record?.role ?? record?.Role ?? 'User',
    isActive: record?.isActive ?? record?.IsActive ?? true,
    isBanned: record?.isBanned ?? record?.IsBanned ?? false,
    createdDate: record?.createdDate ?? record?.CreatedDate ?? '',
});

const UsersTable: React.FC = () => {
    const [userData, setUserData] = useState<any[]>([]);
    const [allUserData, setAllUserData] = useState<any[]>([]);

    useEffect(() => {
        fetchUserData(true);
    }, []);

    const fetchUserData = async (showToast: boolean) => {
        try {
            const myPromise = new Promise((resolve) => {
                fetchData(buildAiUrl('users/'))
                    .then((data) => {
                        const records = Array.isArray(data) ? data.map(mapUserRecord) : [];
                        setAllUserData(records);
                        setUserData(records);
                        resolve(records);
                    })
                    .catch((error) => {
                        console.log(error.message);
                        throw error;
                    });
            });
            if (showToast) {
                toast.promise(myPromise, {
                    pending: "Fetching user data...",
                    success: "User data loaded successfully",
                    error: "Failed to fetch user data",
                });
            } else {
                // Refresh the data without showing the toast
                await myPromise;
            }
        } catch (error: any) {
            console.log(error.message);
            toast.error('Failed to fetch user data');
        }
    };

    const handleSave = async (updatedRecord: any) => {
        try {
            const myPromise = new Promise<void>((resolve) => {
                putData(buildAiUrl(`users/${updatedRecord.id}`), {
                    username: updatedRecord.username,
                    role: updatedRecord.role,
                    isActive: updatedRecord.isActive,
                    isBanned: updatedRecord.isBanned,
                })
                    .then(() => {
                        console.log('User record updated successfully:');
                        resolve();
                    })
                    .catch((error) => {
                        console.log(error.message);
                        throw error;
                    });
            });

            toast.promise(myPromise, {
                pending: "Updating user record...",
                success: "User record updated successfully",
                error: "Failed to update user record",
            });
            fetchUserData(false)
        } catch (error: any) {
            console.log(error.message);
            toast.error('Failed to update user record');
        }
    };

    const handleAdd = async (newRecord: any) => {
        try {
            const myPromise = new Promise<void>((resolve) => {
                postData(buildAiUrl('users/'), {
                    username: newRecord.username,
                    email: newRecord.email,
                    password: newRecord.password,
                    role: newRecord.role,
                })
                    .then(() => {
                        console.log('New user added successfully:');
                        resolve();
                    })
                    .catch((error) => {
                        console.log(error.message);
                        throw error;
                    });
            });

            toast.promise(myPromise, {
                pending: "Adding new user...",
                success: "New user added successfully",
                error: "Failed to add new user",
            });

            // Refresh the data after adding
            fetchUserData(false);
        } catch (error: any) {
            console.log(error.message);
            toast.error('Failed to add new user');
        }
    };

    const handleDelete = async (record: any) => {
        try {
            const myPromise = new Promise<void>((resolve) => {
                deleteData(buildAiUrl(`users/${record.id}`), null)
                    .then(() => {
                        console.log('User record deleted successfully:');
                        resolve();
                    })
                    .catch((error) => {
                        console.log(error.message);
                        throw error;
                    });
            });

            toast.promise(myPromise, {
                pending: "Deleting user record...",
                success: "User record deleted successfully",
                error: "Failed to delete user record",
            });

            // Refresh the data after deletion
            fetchUserData(false);
        } catch (error: any) {
            console.log(error.message);
            toast.error('Failed to delete user record');
        }
    };

    const handleExport = async () => {
        try {
            toast.info('User export is not exposed by backend_new yet.');
        } catch (error: any) {
            console.log(error.message);
            toast.error('Failed to export user data');
        }
    }

    const handleSearch = (query: string) => {
        const normalizedQuery = query.trim().toLowerCase();
        if (!normalizedQuery) {
            setUserData(allUserData);
            return;
        }

        setUserData(
            allUserData.filter((record) =>
                [record.username, record.email, record.role].some((value) =>
                    String(value ?? '').toLowerCase().includes(normalizedQuery)
                )
            )
        );
    };

    return (
        <div>
            <ToastContainer />
            <Table
                search={handleSearch}
                exportData={handleExport}
                data={userData} onSave={handleSave} onAdd={handleAdd} onDelete={handleDelete}
                fieldsConfig={{
                    id: { type: 'hidden' },
                    username: { type: 'text' },
                    email: { type: 'text' },
                    role: { type: 'text' },
                    password: { type: 'password' },
                    isActive: { type: 'checkbox' },
                    isBanned: { type: 'checkbox' },
                }} />
        </div>
    );
};

export default UsersTable;
