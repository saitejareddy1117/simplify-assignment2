import React from "react";
import { Card } from "antd";
import {
  HeartOutlined,
  HeartFilled,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

const UserCard = ({ user, onEdit, onDelete, onLike }) => {
  return (
    <Card
      cover={
        <img
          alt={user.name}
          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
          style={{ height: 200, objectFit: "cover" }}
        />
      }
      actions={[
        user.liked ? (
          <HeartFilled
            key="like"
            style={{ color: "red" }}
            onClick={() => onLike(user.id)}
          />
        ) : (
          <HeartOutlined key="like" onClick={() => onLike(user.id)} />
        ),
        <EditOutlined key="edit" onClick={() => onEdit(user)} />,
        <DeleteOutlined key="delete" onClick={() => onDelete(user.id)} />,
      ]}
    >
      <Card.Meta
        title={user.name}
        description={
          <div>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>
              Website:{" "}
              <a
                href={`http://${user.website}`}
                target="_blank"
                rel="noreferrer"
              >
                {user.website}
              </a>
            </p>
          </div>
        }
      />
    </Card>
  );
};

export default UserCard;
