import { ShipmentCreationForm } from "@/app/proposals/[proposalId]/sessions/[visitNumber]/pageContent";
import { TrackingHistory } from "@/components/visualisation/TrackingHistory";
import { getShipmentStatus } from "@/mappings/colours";
import { SessionParams } from "@/types/generic";
import { components } from "@/types/schema";
import { serverFetch } from "@/utils/server/request";
import {
  Divider,
  Grid,
  Heading,
  HStack,
  Stat,
  StatHelpText,
  StatLabel,
  StatNumber,
  Tag,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Session - Scaup",
};

const getShipments = async (proposalId: string, visitNumber: string) => {
  const res = await serverFetch(`/proposals/${proposalId}/sessions/${visitNumber}/shipments`);

  if (res && res.status === 200) {
    const shipments = await res.json();
    return shipments.items as components["schemas"]["ShipmentOut"][];
  }

  return null;
};

const getExternalTrackingHistory = async (shipmentId: number) => {
  const res = await serverFetch(`/shipments/${shipmentId}/tracking-history`);

  if (res && res.status === 200) {
    const history = (await res.json()) as components["schemas"]["ShipmentHistory"][];
    return history.map((item) => ({
      dewarId: 0,
      dewarStatus: item.description,
      storageLocation: "",
      arrivalDate: item.timestamp,
    }));
  }

  return null;
};

const SessionOverview = async (props: { params: Promise<SessionParams> }) => {
  const params = await props.params;
  const data = await getShipments(params.proposalId, params.visitNumber);

  let tlc: components["schemas"]["TopLevelContainerOut"] | null = null;
  let extTrackingHistory: components["schemas"]["TopLevelContainerOut"]["history"] | null = null;

  if (data && data.length > 0) {
    const resTlc = await serverFetch(`/shipments/${data[data.length - 1].id}/topLevelContainers`);

    if (resTlc.ok) {
      const jsonResTlc = await resTlc.json();
      console.log(jsonResTlc.items.history);
      if (jsonResTlc.items.length > 0) {
        tlc = jsonResTlc.items[0];
      }
    }

    extTrackingHistory = await getExternalTrackingHistory(data[0].id);
  }

  return (
    <VStack alignItems='start'>
      <VStack gap='0' alignItems='start' w='100%'>
        <Heading size='md' color='gray.600'>
          {params.proposalId}-{params.visitNumber}
        </Heading>
        <Heading>Session Samples Dashboard</Heading>
        <Divider borderColor='gray.800' />
      </VStack>
      {data === null ? (
        <VStack w='100%' mt='3em'>
          <Heading variant='notFound'>Session Unavailable</Heading>
          <Text>This session does not exist or you do not have permission to view it.</Text>
        </VStack>
      ) : (
        <>
          <VStack alignItems='start' w='100%'>
            <Text fontSize='18px' mt='2'>
              View existing sample collections for this session, or add new sample collections.
            </Text>{" "}
          </VStack>
          <HStack alignItems='start' flexWrap='wrap' w='100%'>
            <VStack alignItems='start' flex='2 1 300px' minW={0}>
              {data.length > 0 ? (
                <>
                  <Heading mt='3' size='lg' color='grey.700'>
                    Select Existing Sample Collection
                  </Heading>
                  <Grid templateColumns='repeat(5, minmax(0, 1fr))' gap='4px' w='100%'>
                    {data.map((shipment, i) => (
                      <Link href={`${params.visitNumber}/shipments/${shipment.id}`} key={i}>
                        <Stat
                          key={i}
                          _hover={{
                            borderColor: "diamond.400",
                          }}
                          bg='white'
                          overflow='hidden'
                          p={2}
                          border='1px solid grey'
                          borderRadius={5}
                          minW="200px"
                          cursor='pointer'
                        >
                          <StatLabel>
                            <Tag colorScheme={getShipmentStatus(shipment).colour}>
                              {getShipmentStatus(shipment).statusText}
                            </Tag>
                          </StatLabel>
                          <StatNumber>
                            <Text whiteSpace='nowrap' textOverflow='ellipsis' overflow='hidden'>
                              {shipment.name ?? "No Name"}
                            </Text>
                          </StatNumber>
                          <StatHelpText mb='0'>
                            <b>Created: </b>
                            {shipment.creationDate ?? "?"}
                          </StatHelpText>
                        </Stat>
                      </Link>
                    ))}
                  </Grid>
                  <Heading
                    size='md'
                    borderLeft='3px solid'
                    p='0.5em'
                    my='0.5em'
                    borderColor='diamond.800'
                  >
                    or
                  </Heading>
                </>
              ) : (
                <Text fontWeight='600'>
                  This session has no sample collections assigned to it yet. You can:
                </Text>
              )}
              <ShipmentCreationForm
                proposalId={params.proposalId}
                visitNumber={params.visitNumber}
              />
            </VStack>
            {data?.length && tlc && (
              <VStack flex='1 1 150px' minW='150px'>
                <Heading size='md'>
                  Internal Tracking History ({tlc?.code ?? "Unknown"}, {data[data.length - 1].name})
                </Heading>
                <TrackingHistory height='25vh' history={tlc?.history} />
                <Heading size='md'>
                  External Tracking History ({data[data.length - 1].name})
                </Heading>
                <TrackingHistory height='25vh' history={extTrackingHistory} />
              </VStack>
            )}
          </HStack>
        </>
      )}
    </VStack>
  );
};

export default SessionOverview;