"use client";
import { useState, useCallback } from "react";
import { Button, List, Avatar, Dropdown, message } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import { TComment } from "@/types";
import { request } from "@/utils/request-client";
import { decodeEntities, errorMessage, safeHttpUrl } from "@/utils";
import dayjs from "dayjs";

type Props = {
  comment: TComment;
  onDelete: (commentId: string) => void;
};

export const Comment = ({ comment, onDelete }: Props) => {
  const [loading, setLoading] = useState(false);

  // pageUrl comes from whoever posted the comment: only link http(s) URLs.
  const pageUrl = safeHttpUrl(comment.pageUrl);
  const createdAt = dayjs(comment.createdAt).format("HH:mm - DD MMM YYYY");

  const onDeleteComment = useCallback(
    async (comment: TComment) => {
      setLoading(true);
      try {
        await request({
          method: "DELETE",
          path: `/comments/${encodeURIComponent(comment._id)}?secret=${encodeURIComponent(comment.secret)}`,
        });
        onDelete(comment._id);
      } catch (e) {
        message.error(errorMessage(e));
      } finally {
        setLoading(false);
      }
    },
    [onDelete]
  );

  return (
    <List.Item
      key={comment._id}
      actions={[
        <Dropdown
          key="comment-menu"
          destroyOnHidden
          trigger={["click"]}
          placement="bottomRight"
          menu={{
            items: [
              {
                key: "1",
                disabled: !pageUrl,
                onClick: () => {
                  if (pageUrl) window.open(pageUrl, "_blank", "noopener,noreferrer");
                },
                label: "Open page",
              },
              { type: "divider" as const },
              {
                key: "2",
                danger: true,
                onClick: () => onDeleteComment(comment),
                label: "Delete",
              },
            ],
          }}
        >
          <Button type="text" loading={loading} icon={<MoreOutlined />} />
        </Dropdown>,
      ]}
    >
      <List.Item.Meta
        title={decodeEntities(comment.author)}
        avatar={
          <Avatar
            src={`https://www.gravatar.com/avatar/${encodeURIComponent(comment.gravatar ?? "")}?d=monsterid`}
          />
        }
        description={
          <>
            {pageUrl ? (
              <a
                style={{ fontSize: 12 }}
                target="_blank"
                rel="noopener noreferrer"
                href={pageUrl}
              >
                {createdAt}
              </a>
            ) : (
              <span style={{ fontSize: 12 }}>{createdAt}</span>
            )}
            <div>
              {decodeEntities(comment.body)}
            </div>
          </>
        }
      />
    </List.Item>
  );
};
