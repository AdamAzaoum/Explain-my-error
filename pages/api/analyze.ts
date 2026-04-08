import type { NextApiRequest, NextApiResponse } from 'next';
import { analyzeError, ErrorAnalysis } from '@/lib/errorAnalyzer';

interface RequestBody {
  error: string;
  code?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ErrorAnalysis | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { error, code } = req.body as RequestBody;

    if (!error || typeof error !== 'string') {
      return res.status(400).json({ error: 'Error message is required' });
    }

    const analysis = await analyzeError(error, code);
    return res.status(200).json(analysis);
  } catch (error) {
    console.error('Error in analyze endpoint:', error);
    return res.status(500).json({ error: 'Failed to analyze error' });
  }
}
