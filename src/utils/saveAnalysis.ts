import { supabase } from '../lib/supabase';
import { FullAnalysis } from '../agents/orchestrator';

export async function saveAnalysis(analysis: FullAnalysis): Promise<void> {
  try {
    const { error } = await supabase.from('analyses').insert({
      message: analysis.message,
      results: analysis.results,
      composite_risk_score: analysis.compositeRiskScore,
    });

    if (error) {
      console.error('Failed to save analysis:', error);
    }
  } catch (error) {
    console.error('Error saving analysis:', error);
  }
}

export async function getRecentAnalyses(limit: number = 10): Promise<FullAnalysis[]> {
  try {
    const { data, error } = await supabase
      .from('analyses')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Failed to fetch analyses:', error);
      return [];
    }

    return (data || []).map((row) => ({
      message: row.message,
      results: row.results,
      compositeRiskScore: row.composite_risk_score,
      timestamp: row.created_at,
    }));
  } catch (error) {
    console.error('Error fetching analyses:', error);
    return [];
  }
}
