import { Card, Divider } from "antd";
import { HeartOutlined, HeartFilled } from "@ant-design/icons";
import { useAppSelector } from "../../hooks/useCustomRedux";



export default function FavoritesList() {
    const value = useAppSelector((state) => state.favor)
    return (
        <Card title="List Favorites User" style={{ width: 300 }}>
            {value.map((user, index) => (
                <div key={user.id} style={{ marginBottom: 10 }}>
                    <p>
                        <strong>UserName:</strong> {user.name}
                    </p>
                    <p>
                        Favorites:{" "}
                        {user.isFavor ? (
                            <HeartFilled style={{ color: "red" }} />
                        ) : (
                            <HeartOutlined style={{ color: "black" }} />
                        )}
                    </p>
                    {index !== value.length - 1 && <Divider />}
                </div>
            ))}
        </Card>
    );
}
