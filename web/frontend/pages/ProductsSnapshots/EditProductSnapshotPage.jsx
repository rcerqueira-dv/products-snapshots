import React from 'react';
import {
  Page,
  Layout
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { useTranslation, Trans } from "react-i18next";
import { useNavigate } from 'react-router-dom';
import ProductSnapshotEdit from '../../components/products_snapshots/ProductSnapshotEdit';



const EditProductSnapshotPage = ({ id }) => {
  const handleGoBackClick = () => {
    navigate('/ProductsSnapshots/IndexProductSnapshotPage'); // Navega a la página de edición con el id 1
  };

  const navigate = useNavigate();

  const { t } = useTranslation();

  return (
    <Page>
      <TitleBar
        title={id + t("NavigationMenu.productSnapshot.edit")}
        primaryAction={{
          content: t("NavigationMenu.back"),
          onAction: handleGoBackClick,
        }} />
      <Layout>
        <Layout.Section>
          <ProductSnapshotEdit id={id} />
        </Layout.Section>
      </Layout>
    </Page>
  )
}

export default EditProductSnapshotPage