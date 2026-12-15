{{- define "mon-bot.labels" -}}
app.kubernetes.io/name: {{ .Chart.Name }}
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}

{{- define "mon-bot.secretName" -}}
{{- .Values.existingSecret | default .Release.Name }}
{{- end }}
