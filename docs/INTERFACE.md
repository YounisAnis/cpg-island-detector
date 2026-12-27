# Detector interface

The application keeps the detector, benchmarks and method pages, the shared theme and navigation, and the existing fonts, illustrations and styles.

## From input to output

1. The editor accepts raw DNA, FASTA, files or built-in hg38 examples. The browser uses one parser for the base counter and the sequence viewer. The server validates each record independently.
2. The detector reads server settings from `GET /api/v1/config` and sends the sequence to `POST /api/v1/detect`. The response supplies the window scores, skipped positions, hit counts and regions.
3. The gauge shows the highest eligible window score. A single hit has zero centre-to-centre span. A record with no eligible windows has no score.
4. The track plots window starts. On dense tracks, each continuous run retains the highest score per screen column. The sequence viewer and sortable table use record-relative intervals.
5. JSON retains all records and uses `null` for skipped windows. CSV contains region statistics. BED column 5 is the mean hit score multiplied by 1,000 and rounded. The record ID is a label, even when a FASTA header contains genome coordinates.

The benchmark page reads static results. The method page identifies the submitted manuscript, explains the locked scan parameters and describes the limits of interpretation. Neither page uses submitted DNA to calculate performance.
