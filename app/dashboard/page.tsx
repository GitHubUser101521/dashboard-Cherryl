"use client"
import { Layout, Menu, Card, Typography, Button, Space, Avatar, message } from 'antd'
import { UserOutlined, IdcardOutlined, BookOutlined, CheckCircleOutlined, LogoutOutlined } from '@ant-design/icons'
import { useEffect } from 'react'

const { Header, Content } = Layout
const { Title, Text } = Typography

function page() {
    const [messageApi, contextHolder] = message.useMessage()

    const success = () => {
        messageApi.open({
            type: 'success',
            content: `Welcome back, ${studentData.fullName}!`,
        })
    }

    const studentData = {
        fullName: 'Cherryl Callista C. ',
        studentId: '123456789',
        currentSemester: 'Semester III',
        gpa: 100,
        activeStatus: 'Active',
    }

    useEffect(()=> {
        success()
    }, [])

    const menuItems = [
        {
            label: 'Dashboard',
            key: 'dashboard'
        },
        {
            label: 'Un Que',
            key: 'unque'
        },
        {
            label: 'Un Grr',
            key: 'ungrr'
        }
    ]

    return (
        <Layout style={{ minHeight: '100vh' }}>
            {contextHolder}
            <Header>
                <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']} items={menuItems} />
            </Header>

            <Content style={{ padding: '50px' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <Title level={2}>Student Dashboard</Title>

                <Card
                    title={
                        <Space>
                            <Avatar size={40} icon={<UserOutlined />} />
                            <Title level={4} style={{ margin: 0 }}>
                            Student Overview
                            </Title>
                        </Space>
                    }
                    style={{ marginTop: '24px' }}
                >
                    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                    <Text>
                        <IdcardOutlined /> <strong>Full Name:</strong> {studentData.fullName}
                    </Text>
                    <Text>
                        <IdcardOutlined /> <strong>Student ID:</strong> {studentData.studentId}
                    </Text>
                    <Text>
                        <BookOutlined /> <strong>Current Semester:</strong> {studentData.currentSemester}
                    </Text>
                    <Text>
                        <CheckCircleOutlined /> <strong>GPA:</strong> {studentData.gpa}
                    </Text>
                    <Text>
                        <UserOutlined /> <strong>Active Status:</strong> {studentData.activeStatus}
                    </Text>
                    </Space>
                </Card>
                
                <Space style={{ marginTop: '24px' }}>
                    <Button type="primary" icon={<UserOutlined />} style={{ cursor: 'not-allowed' }}>
                        View Profile
                    </Button>
                    
                    <a href="/">
                        <Button type="default" danger icon={<LogoutOutlined />}>
                            Log Out
                        </Button>
                    </a>
                </Space>
                </div>
            </Content>
        </Layout>
    )
}

export default page