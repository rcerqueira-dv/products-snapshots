import React from 'react';
import {
  Page,
  Layout
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { useTranslation, Trans } from "react-i18next";
import { useNavigate } from 'react-router-dom';

import ProductSnapshotIndexTable from '../../components/products_snapshots/ProductSnapshotIndexTable';

const IndexProductSnapshotPage = () => {

  const navigate = useNavigate();

  const handleNewClick = () => {
    navigate('/ProductsSnapshots/CreateProductSnapshotPage'); // Navega a la página de edición con el id 1
  };

  const { t } = useTranslation();
  return (

    <Page>
      <TitleBar
        title={t("NavigationMenu.productSnapshot.index")}
        primaryAction={{
          content: t("NavigationMenu.productSnapshot.create"),
          onAction: handleNewClick,
        }} />
      <Layout>
        <Layout.Section>
          <ProductSnapshotIndexTable />
        </Layout.Section>
      </Layout>
    </Page>

  )
};

export default IndexProductSnapshotPage;
