import React from 'react';
import {
  Page,
  Layout
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { useTranslation, Trans } from "react-i18next";
import { useNavigate } from 'react-router-dom';
import ProductSnapshotCreate from '../../components/products_snapshots/ProductSnapshotCreate';

const CreateProductSnapshotPage = () => {
  const navigate = useNavigate();

  const handleGoBackClick = () => {
    navigate('/ProductsSnapshots/IndexProductSnapshotPage'); // Navega a la página de edición con el id 1
  };
  const { t } = useTranslation();
  return (

    <Page>
      <TitleBar
        title={t("NavigationMenu.productSnapshot.create")}
        primaryAction={{
          content: t("NavigationMenu.back"),
          onAction: handleGoBackClick,
        }} />
      <Layout>
        <Layout.Section>
          <ProductSnapshotCreate />
        </Layout.Section>
      </Layout>
    </Page>

  )
};

export default CreateProductSnapshotPage;
