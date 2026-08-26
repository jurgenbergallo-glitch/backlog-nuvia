import { Bug } from './types';

export const fetchSpreadsheetData = async (accessToken: string, spreadsheetId: string): Promise<Bug[]> => {
  if (!spreadsheetId) {
    throw new Error('Spreadsheet ID is not defined.');
  }

  // We are fetching the first sheet data by not specifying a range, or by specifying "A:Z"
  // But to be safe we can use a basic range like "Sheet1!A1:Z" or just fetch the first sheet's name
  
  // Fetch spreadsheet metadata to get the first sheet's title
  const metaRes = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    }
  });

  if (!metaRes.ok) {
    throw new Error('Failed to fetch spreadsheet metadata. Make sure the ID is correct and you have access.');
  }

  const metaData = await metaRes.json();
  const firstSheetTitle = metaData.sheets[0].properties.title;

  // Fetch the actual data
  const dataRes = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${firstSheetTitle}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    }
  });

  if (!dataRes.ok) {
    throw new Error('Failed to fetch spreadsheet data.');
  }

  const data = await dataRes.json();
  const rows: string[][] = data.values || [];

  if (rows.length === 0) {
    return [];
  }

  const headers = rows[0];
  const bugs: Bug[] = [];

  // Reusing parsing logic mapping to the expected keys
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const rowData: Record<string, string> = {};
    headers.forEach((header, index) => {
      rowData[header.trim()] = row[index] || '';
    });

    // Check Recurrence
    const isRecurrence = 
      rowData['É reincidência?']?.trim().toLowerCase() === 'sim' ||
      rowData['Reincidência?']?.trim().toLowerCase() === 'sim' ||
      rowData['reincidencia']?.trim().toLowerCase() === 'sim';

    const severityRaw = rowData['Grau']?.trim() || '—';
    const severity = severityRaw.replace(/^[🔴🟠🟡🟢]\s*/, '');

    bugs.push({
      id: rowData['ID']?.trim() || `BUG-${i}`,
      contactInfo: rowData['Telefone/E-mail']?.trim() || '',
      conversationId: rowData['ID da conversa']?.trim() || '',
      description: rowData['O que foi identificado']?.trim() || '',
      severity: severity,
      status: rowData['Status']?.trim() || 'Aberto',
      solution: rowData['Solução adotada']?.trim() || '',
      isRecurrence,
    });
  }

  return bugs;
};
