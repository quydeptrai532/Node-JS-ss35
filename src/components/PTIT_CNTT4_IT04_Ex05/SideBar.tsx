import { Layout, Menu } from "antd";
import {
    UserOutlined,
    DollarOutlined,
    BarChartOutlined,
    FileOutlined,
    DashboardOutlined,
    LeftOutlined,
} from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../hooks/useCustomRedux";
import { toggleSidebar } from "../../slices/sideBarSlice";

const { Sider } = Layout;

export default function Sidebar() {
    const collapsed = useAppSelector((state) => state.sideBar.collapsed);
    const dispatch = useAppDispatch();

    return (
        <Sider
            collapsible={false}
            width={200}
            style={{ minHeight: "100vh" }}
            collapsed={collapsed}
        >
            <Menu theme="dark" mode="inline">
                <Menu.Item key="1" icon={<DashboardOutlined />}>
                    Bảng điều khiển
                </Menu.Item>
                <Menu.Item key="2" icon={<UserOutlined />}>
                    Tài khoản
                </Menu.Item>
                <Menu.Item key="3" icon={<DollarOutlined />}>
                    Tài sản
                </Menu.Item>
                <Menu.Item key="4" icon={<BarChartOutlined />}>
                    Thống kê
                </Menu.Item>
                <Menu.Item key="5" icon={<FileOutlined />}>
                    Tài liệu
                </Menu.Item>
                <Menu.Item
                    key="6"
                    icon={<LeftOutlined />}
                    onClick={() => dispatch(toggleSidebar())}
                >
                    Thu gọn
                </Menu.Item>
            </Menu>
        </Sider>
    );
}
