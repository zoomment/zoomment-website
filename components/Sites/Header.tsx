"use client";
import { useState, useCallback } from "react";
import { Button, Flex, Dropdown, Modal, message, theme } from "antd";
import Title from "antd/es/typography/Title";
import { MoreOutlined } from "@ant-design/icons";
import { TSite } from "@/types";
import { request } from "@/utils/request-client";
import { errorMessage } from "@/utils";

type Props = {
  site: TSite;
  onDelete: (siteId: string) => void;
};

export const Header = ({ site, onDelete }: Props) => {
  const [loading, setLoading] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const siteId = site._id;

  const onDeleteSite = useCallback(async () => {
    setLoading(true);
    try {
      await request({
        method: "DELETE",
        path: `/sites/${encodeURIComponent(siteId)}`,
      });
      onDelete(siteId);
    } catch (e) {
      message.error(errorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [siteId, onDelete]);

  const confirmDeleteSite = useCallback(() => {
    Modal.confirm({
      title: `Delete ${site.domain}?`,
      content:
        "This removes the site from your dashboard. This can't be undone.",
      okText: "Delete site",
      okButtonProps: { danger: true },
      cancelText: "Cancel",
      onOk: onDeleteSite,
    });
  }, [site.domain, onDeleteSite]);

  return (
    <Flex
      justify="space-between"
      align="center"
      style={{
        position: "sticky",
        top: 0,
        padding: "0 15px",
        height: 50,
        zIndex: 80,
        backgroundColor: colorBgContainer,
        borderBottom: "2px solid var(--ink)",
      }}
    >
      <Title level={4} style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 400, textTransform: "uppercase", fontSize: 18 }}>
        {site.domain}
      </Title>
      <Dropdown
        trigger={["click"]}
        placement="bottomRight"
        menu={{
          items: [
            {
              key: "1",
              onClick: () =>
                window.open(
                  `/rss/${encodeURIComponent(site.domain)}`,
                  "_blank",
                  "noopener,noreferrer"
                ),
              label: "Get RSS feed",
            },
            { type: "divider" as const },
            {
              key: "4",
              danger: true,
              onClick: confirmDeleteSite,
              label: "Delete site",
            },
          ],
        }}
      >
        <Button loading={loading} type="text" icon={<MoreOutlined />} />
      </Dropdown>
    </Flex>
  );
};
