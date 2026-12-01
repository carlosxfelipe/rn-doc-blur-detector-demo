import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import {
  DEFAULT_LAPLACIAN_CONFIG,
  FRAMING_PROFILE_DEFAULTS,
} from 'rn-doc-blur-detector';
import { version as packageVersion } from 'rn-doc-blur-detector/package.json';
import { DEFAULT_MAX_FILE_SIZE_MB } from 'rn-doc-blur-detector/pdf';

import { Icon } from '../components/Icon';

const PACKAGE_REPO_URL =
  'https://github.com/carlosxfelipe/rn-doc-blur-detector';

export function AboutScreen() {
  const isDark = useColorScheme() === 'dark';

  const colors = isDark
    ? {
        bg: '#0B1120',
        card: '#111827',
        surface: '#090D16',
        border: '#334155',
        text: '#F8FAFC',
        muted: '#94A3B8',
        primary: '#60A5FA',
      }
    : {
        bg: '#F8FAFC',
        card: '#FFFFFF',
        surface: '#F1F5F9',
        border: '#CBD5E1',
        text: '#0F172A',
        muted: '#475569',
        primary: '#1D4ED8',
      };

  const handleOpenRepo = () => {
    Linking.openURL(PACKAGE_REPO_URL).catch(() => {});
  };

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.content}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colors.text }]}>
            rn-doc-blur-detector
          </Text>
          <View
            style={[
              styles.versionBadge,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.versionText, { color: colors.primary }]}>
              {`v${packageVersion}`}
            </Text>
          </View>
        </View>
        <Text style={[styles.body, { color: colors.muted }]}>
          App demo em React Native 0.88.1 (sem Expo) validando o core em
          TypeScript puro para detecção de nitidez e enquadramento de documentos
          100% no dispositivo.
        </Text>
        <Pressable
          onPress={handleOpenRepo}
          accessibilityRole="link"
          accessibilityLabel="Abrir repositório do pacote rn-doc-blur-detector no GitHub"
          style={[
            styles.linkButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Icon name="github" size={18} color={colors.text} />
          <Text
            numberOfLines={1}
            style={[styles.linkText, { color: colors.primary }]}
          >
            github.com/carlosxfelipe/rn-doc-blur-detector
          </Text>
        </Pressable>
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.title, { color: colors.text }]}>
          Parâmetros Padrão
        </Text>
        <Text style={[styles.row, { color: colors.muted }]}>
          {`• Dimensão máxima de análise: ${DEFAULT_LAPLACIAN_CONFIG.maxAnalysisDim} px`}
        </Text>
        <Text style={[styles.row, { color: colors.muted }]}>
          {`• Score Nítido: ≥ ${DEFAULT_LAPLACIAN_CONFIG.sharpScoreThreshold}`}
        </Text>
        <Text style={[styles.row, { color: colors.muted }]}>
          {`• Score Borrado: < ${DEFAULT_LAPLACIAN_CONFIG.blurScoreThreshold}`}
        </Text>
        <Text style={[styles.row, { color: colors.muted }]}>
          {`• Limite padrão de arquivo na demo: ${DEFAULT_MAX_FILE_SIZE_MB} MB`}
        </Text>
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.title, { color: colors.text }]}>
          Perfis de Enquadramento
        </Text>
        <Text style={[styles.body, { color: colors.muted }]}>
          A detecção de nitidez e de bordas cortadas é igual em todos os perfis;
          o que muda são as tolerâncias de área, proporção, inclinação e
          centralização:
        </Text>
        <Text style={[styles.row, { color: colors.muted }]}>
          {`• Auto: área ≥ ${Math.round(
            FRAMING_PROFILE_DEFAULTS.auto.minAreaCoverage * 100,
          )}% • inclinação ≤ ${
            FRAMING_PROFILE_DEFAULTS.auto.maxSkewDegrees
          }° • centro ≤ ${Math.round(
            FRAMING_PROFILE_DEFAULTS.auto.maxCenterOffsetRatio * 100,
          )}% • sem validação estrita de proporção`}
        </Text>
        <Text style={[styles.row, { color: colors.muted }]}>
          {`• Folha A4 / Contrato: área ≥ ${Math.round(
            FRAMING_PROFILE_DEFAULTS.a4.minAreaCoverage * 100,
          )}% • proporção ${FRAMING_PROFILE_DEFAULTS.a4.minAspectRatio}–${
            FRAMING_PROFILE_DEFAULTS.a4.maxAspectRatio
          }:1 • inclinação ≤ ${
            FRAMING_PROFILE_DEFAULTS.a4.maxSkewDegrees
          }° • centro ≤ ${Math.round(
            FRAMING_PROFILE_DEFAULTS.a4.maxCenterOffsetRatio * 100,
          )}%`}
        </Text>
        <Text style={[styles.row, { color: colors.muted }]}>
          {`• Identidade (RG/CNH): área ≥ ${Math.round(
            FRAMING_PROFILE_DEFAULTS['id-card'].minAreaCoverage * 100,
          )}% • proporção ${
            FRAMING_PROFILE_DEFAULTS['id-card'].minAspectRatio
          }–${
            FRAMING_PROFILE_DEFAULTS['id-card'].maxAspectRatio
          }:1 • inclinação ≤ ${
            FRAMING_PROFILE_DEFAULTS['id-card'].maxSkewDegrees
          }° • centro ≤ ${Math.round(
            FRAMING_PROFILE_DEFAULTS['id-card'].maxCenterOffsetRatio * 100,
          )}%`}
        </Text>
        <Text style={[styles.body, { color: colors.muted }]}>
          Nas telas de validação e coleta da demo, enquadramentos "good" e
          "warning" são aceitos (ex.: inclinação acima do ideal ou pequeno
          contato em uma única borda geram apenas ressalva); apenas "poor"
          (corte severo, múltiplas bordas ou documento muito distante) e
          "insufficient" bloqueiam o envio.
        </Text>
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.title, { color: colors.text }]}>
          Suporte de PDF por Plataforma
        </Text>
        <Text style={[styles.body, { color: colors.muted }]}>
          • Android e iOS: PDF.js 4.10.38 vendorizado offline via Blob URLs na
          WebView.
        </Text>
        <Text style={[styles.body, { color: colors.muted }]}>
          • Web (react-native-web): HTMLCanvasElement para imagens e PDF.js
          4.10.38 via CDN para PDFs.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 16, gap: 12 },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: { fontSize: 16, fontWeight: '700' },
  versionBadge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '700',
  },
  body: { fontSize: 14, lineHeight: 20 },
  row: { fontSize: 14, lineHeight: 20 },
  linkButton: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  linkText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
  },
});
