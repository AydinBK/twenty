import { useParams } from 'react-router-dom';
import { OpenRecordIn } from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';

import { WorkspaceRouteUnavailable } from '@/ui/layout/page/components/WorkspaceRouteUnavailable';
import { findCoreObjectShowPage } from '@/object-core/utils/findCoreObjectShowPage';
import { useObjectMetadataItems } from '@/object-metadata/hooks/useObjectMetadataItems';
import { useResolveOpenRecordIn } from '@/object-record/record-index/hooks/useResolveOpenRecordIn';
import { RecordSplitView } from '@/object-record/record-split-view/components/RecordSplitView';
import { useWorkspaceSurface } from '@/ui/layout/hooks/useWorkspaceSurface';
import {
  type RecordShowPageParameters,
  RecordShowPageContent,
} from '@/object-record/record-show/components/RecordShowPageContent';

export const RecordShowPage = () => {
  const parameters = useParams<RecordShowPageParameters>();
  const workspaceSurface = useWorkspaceSurface();
  const { objectMetadataItems } = useObjectMetadataItems();
  const openRecordIn = useResolveOpenRecordIn(
    parameters.objectNameSingular ?? '',
  );

  const isInSidePanel = workspaceSurface.type === 'side-panel';
  const routeObjectMetadataItem = objectMetadataItems.find(
    (objectMetadataItem) =>
      objectMetadataItem.nameSingular === parameters.objectNameSingular,
  );

  if (isInSidePanel && !isDefined(routeObjectMetadataItem)) {
    return <WorkspaceRouteUnavailable />;
  }

  const CoreObjectShowPage = findCoreObjectShowPage(
    parameters.objectNameSingular,
  );

  const recordShowPage =
    isDefined(CoreObjectShowPage) && isDefined(parameters.objectRecordId) ? (
      <CoreObjectShowPage objectRecordId={parameters.objectRecordId} />
    ) : (
      <RecordShowPageContent parameters={parameters} />
    );

  if (
    !isInSidePanel &&
    openRecordIn === OpenRecordIn.SPLIT_VIEW &&
    isDefined(routeObjectMetadataItem)
  ) {
    return (
      <RecordSplitView objectMetadataItem={routeObjectMetadataItem}>
        {recordShowPage}
      </RecordSplitView>
    );
  }

  return recordShowPage;
};
