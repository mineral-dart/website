{{- define "my-bot.labels" -}}
app.kubernetes.io/name: {{ .Chart.Name }}
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}

{{- define "my-bot.secretName" -}}
{{- .Values.existingSecret | default .Release.Name }}
{{- end }}
