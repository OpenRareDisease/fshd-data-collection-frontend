/**
 * Result Page
 * 分析结果展示页
 */

import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Button,
  Card,
  Progress,
  Tag,
  Divider,
  Image,
  Space,
  Row,
  Col,
  Alert,
} from "antd";
import {
  CheckCircleOutlined,
  WarningOutlined,
  ExclamationCircleOutlined,
  DownloadOutlined,
  LeftOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import Header from "@components/Header";
import { getRiskLevel, getRiskColor, getStorageItem } from "@utils/helpers";
import { RISK_LEVELS } from "@config/constants";
import "./index.less";

const ResultPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [resultData, setResultData] = useState(null);
  const [uploadedImages, setUploadedImages] = useState([]);

  useEffect(() => {
    // 从路由 state 或本地存储获取数据
    const result =
      location.state?.result || getStorageItem("fshd_analysis_result");
    const images = getStorageItem("fshd_upload_images", []);

    if (!result) {
      // 如果没有结果数据，返回上传页
      navigate("/upload");
      return;
    }

    setResultData(result);
    setUploadedImages(images);
  }, [location, navigate]);

  if (!resultData) {
    return null;
  }

  const riskLevel = getRiskLevel(resultData.riskProbability);
  const riskColor = getRiskColor(riskLevel);
  const riskPercentage = Math.round(resultData.riskProbability * 100);

  // 风险等级图标
  const getRiskIcon = (level) => {
    switch (level) {
      case RISK_LEVELS.HIGH:
        return <ExclamationCircleOutlined />;
      case RISK_LEVELS.MEDIUM:
        return <WarningOutlined />;
      case RISK_LEVELS.LOW:
        return <CheckCircleOutlined />;
      default:
        return null;
    }
  };

  // 处理新建分析
  const handleNewAnalysis = () => {
    navigate("/upload");
  };

  // 处理查找医院
  const handleFindHospital = () => {
    // TODO: 实现查找医院功能
    window.open("https://www.google.com/maps/search/神经内科医院", "_blank");
  };

  return (
    <div className="result-page">
      <Header />

      <div className="result-content">
        <div className="container">
          {/* 页面标题 */}
          <div className="page-header">
            <Button
              type="text"
              icon={<LeftOutlined />}
              onClick={() => navigate("/upload")}
              className="back-button"
            >
              返回
            </Button>
            <h2 className="page-title">{t("result.title")}</h2>
          </div>

          {/* 风险评估 */}
          <Card className="risk-card" bordered={false}>
            <div className="risk-header">
              <h3 className="section-title">{t("result.riskAssessment")}</h3>
            </div>

            <div className="risk-content">
              <div className="risk-progress">
                <Progress
                  type="circle"
                  percent={riskPercentage}
                  strokeColor={riskColor}
                  strokeWidth={8}
                  width={160}
                  format={() => (
                    <div className="risk-progress-content">
                      <div className="risk-percentage">{riskPercentage}%</div>
                      <div className="risk-label">{t("result.fshdRisk")}</div>
                    </div>
                  )}
                />
              </div>

              <div className="risk-info">
                <div className="risk-level-tag">
                  <Tag
                    color={riskColor}
                    icon={getRiskIcon(riskLevel)}
                    style={{ fontSize: 16, padding: "8px 16px" }}
                  >
                    {t(`result.${riskLevel}Risk`)}
                  </Tag>
                </div>

                <div className="risk-description">
                  {riskLevel === RISK_LEVELS.HIGH && (
                    <Alert
                      message="建议尽快就医"
                      description="检测结果显示较高的 FSHD 风险特征，建议尽快前往专科医院进行详细检查。"
                      type="error"
                      showIcon
                    />
                  )}
                  {riskLevel === RISK_LEVELS.MEDIUM && (
                    <Alert
                      message="建议进一步观察"
                      description="检测结果显示中等 FSHD 风险特征，建议定期观察并咨询医生。"
                      type="warning"
                      showIcon
                    />
                  )}
                  {riskLevel === RISK_LEVELS.LOW && (
                    <Alert
                      message="未发现明显异常"
                      description="检测结果显示较低的 FSHD 风险特征，请继续保持健康生活方式。"
                      type="success"
                      showIcon
                    />
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* 特征识别 */}
          <Card className="features-card" bordered={false}>
            <h3 className="section-title">{t("result.featuresDetected")}</h3>
            <Divider />

            <Space direction="vertical" size="middle" style={{ width: "100%" }}>
              {resultData.features?.map((feature, index) => (
                <div key={index} className="feature-item">
                  <div className="feature-header">
                    <span className="feature-category">
                      {t(`categories.${feature.category}.title`)}
                    </span>
                    <Tag color={feature.detected ? "success" : "default"}>
                      {feature.detected ? "已检测" : "未检测"}
                    </Tag>
                  </div>
                  <div className="feature-description">
                    {feature.description}
                  </div>
                  <Progress
                    percent={Math.round(feature.confidence * 100)}
                    size="small"
                    strokeColor={feature.detected ? "#52c41a" : "#d9d9d9"}
                  />
                </div>
              ))}
            </Space>
          </Card>

          {/* 图像分析 */}
          <Card className="images-card" bordered={false}>
            <h3 className="section-title">{t("result.imageAnalysis")}</h3>
            <Divider />

            <Row gutter={[16, 16]}>
              {uploadedImages.map((image) => (
                <Col key={image.id} xs={12} sm={8} md={6}>
                  <div className="analysis-image-wrapper">
                    <Image
                      src={image.preview}
                      alt={image.name}
                      className="analysis-image"
                    />
                    <div className="image-label">
                      {t(`categories.${image.category}.title`)}
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Card>

          {/* 转诊建议 */}
          {riskLevel !== RISK_LEVELS.LOW && (
            <Card className="referral-card" bordered={false}>
              <h3 className="section-title">{t("result.referralAdvice")}</h3>
              <Divider />

              <p className="referral-description">
                {t("result.referralDescription")}
              </p>

              <Button
                type="primary"
                size="large"
                icon={<EnvironmentOutlined />}
                onClick={handleFindHospital}
                block
              >
                {t("result.findHospital")}
              </Button>
            </Card>
          )}

          {/* 操作按钮 */}
          <div className="action-buttons">
            <Space direction="vertical" size="middle" style={{ width: "100%" }}>
              <Button
                size="large"
                icon={<DownloadOutlined />}
                block
                onClick={() => {
                  // TODO: 实现下载报告功能
                  console.log("Download report");
                }}
              >
                {t("result.downloadReport")}
              </Button>

              <Button
                type="primary"
                size="large"
                block
                onClick={handleNewAnalysis}
              >
                {t("result.newAnalysis")}
              </Button>
            </Space>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
