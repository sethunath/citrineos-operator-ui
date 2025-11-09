// SPDX-FileCopyrightText: 2025 Contributors to the CitrineOS Project
//
// SPDX-License-Identifier: Apache-2.0

import { useTable } from '@refinedev/antd';
import { ResourceType } from '@util/auth';
import { getPlainToInstanceOptions } from '@util/tables';
import React, { useMemo } from 'react';
import { GET_METER_VALUES_FOR_TRANSACTION } from '../../meter-values/queries';
import { MeterValueDto } from '../../../dtos/meter.value.dto';
import { getMeterValueColumns } from '../../meter-values/columns';
import { Table } from 'antd';
import { MeterValueDtoProps } from '@citrineos/base';

export interface TransactionMeterValuesListProps {
  transactionDatabaseId: number;
}

export const TransactionMeterValuesList = ({
  transactionDatabaseId,
}: TransactionMeterValuesListProps) => {
  const { tableProps } = useTable<MeterValueDto>({
    resource: ResourceType.METER_VALUES,
    sorters: {
      initial: [{ field: MeterValueDtoProps.timestamp, order: 'desc' }],
    },
    meta: {
      gqlQuery: GET_METER_VALUES_FOR_TRANSACTION,
      gqlVariables: { transactionDatabaseId },
    },
    queryOptions: getPlainToInstanceOptions(MeterValueDto),
  });

  const columns = useMemo(() => getMeterValueColumns(), []);

  return (
    <Table rowKey="id" className="full-width" {...tableProps}>
      {columns}
    </Table>
  );
};
