/* Malee's CI. Every figure is a button with data-evidence. No source, no number. */
(function () {
  const I18N = {
    en: {
      eyebrow: "Competitor intelligence",
      tagline: "Malee Group. For the business analyst, the team lead, and management meetings.",
      collected: "Collected",
      nav_summary: "Summary",
      nav_frequency: "Frequency",
      nav_timeline: "Timeline",
      nav_prices: "Prices",
      nav_sentiment: "Sentiment",
      nav_compare: "Comparison",
      nav_coverage: "Coverage",
      nav_methods: "About the data",
      tab_overview: "Overview",
      tab_scores: "Scores",
      tab_sentiment: "Scores",
      tab_campaigns: "Campaigns and timeline",
      tab_timeline: "Timeline",
      tab_prices: "Prices",
      tab_coverage: "Sources",
      tab_feed: "Feed",
      actions_title: "What to do this week",
      see_detail: "See detail",
      details_toggle: "Details",
      actions_do: "What to do",
      actions_why: "Why",
      score_all: "All posts",
      score_nofan: "Product sentiment (no presenter effect)",
      praise_on: "Include presenter-only praise",
      presenter_tag: "Presenter",
      rule_note: "of the disagreements are only the presenter-praise rule. Checky had marked that praise neutral. The working label keeps it positive.",
      checky_file: "Checky results",
      indicative: "Indicative only",
      vs_period: "Vs previous",
      prev_window: "30 days",
      driving: "What's driving it",
      why_score: "Why this score?",
      lifted: "Pushed up",
      pulled: "Pulled down",
      complaints: "Complaints",
      trend: "Score by week",
      trend_empty: "Not enough weeks to show a trend.",
      healthy: "Healthy",
      watch: "Watch",
      risk: "At risk",
      open_brand: "Open this brand",
      filters: "Filters",
      all: "All",
      from: "From",
      to: "To",
      brands: "Brands",
      channel: "Channel",
      type: "Type",
      presenter_on: "Include presenter posts",
      reset: "Reset filters",
      all_dates: "All collected dates",
      showing: "Showing",
      summary_title: "Executive summary",
      summary_hint: "Key moves in the briefing window. Each figure opens the source, the collected date, and the method.",
      so_what: "So what",
      then_what: "Then what",
      evidence: "Evidence",
      no_summary: "No briefing file yet.",
      freq_title: "Campaign and posting frequency",
      freq_hint: "Posts in the collected files, by brand, channel, and week. A week with no row is not shown. An empty week is not a measured zero.",
      week_of: "Week of",
      monday: "Weeks start on Monday, Bangkok time.",
      no_posts: "No posts in the collected files for this filter.",
      reactions: "Reactions",
      comments: "Comments",
      shares: "Shares",
      likes: "Likes",
      reposts: "Reposts",
      replies: "Replies",
      quotes: "Quotes",
      impressions: "Impressions, as returned",
      hold_title: "Instagram",
      hold_note: "Followers only, on hold. These are profile totals from the access test, not a post feed. Where the page text and the page data disagree, both figures are shown. TikTok posts are collected and sit in the competitor feed.",
      hold_pill: "Followers only, on hold",
      followers_json: "Followers in the page data",
      profile_posts: "Posts on the profile",
      caveat_title: "How to read this",
      caveat_x: "X volume is driven by fan bursts. A larger total is not a larger brand campaign, and the brands are not strictly comparable.",
      caveat_comments: "Facebook comments are previews only, about 10 per post, not the full thread.",
      caveat_ads: "Tipco ad listings are the first page only. Missing IDs are not estimated.",
      caveat_labels: "Current-window labels were checked against Checky. A label still marked pending keeps a pending badge. Sentiment is the working label.",
      fb_metrics_as_shown: "As shown on the posts",
      active_meta_ads_matching: "Matching active ads",
      labeled_items: "Labeled items",
      cant_open: "Couldn't open",
      sent_positive: "Positive",
      sent_neutral: "Neutral",
      sent_negative: "Negative",
      sent_mixed: "Mixed",
      sentiment_hint: "Each n is the number of labeled items in this filter. Open n to see those items.",
      page_posts: "Page posts and public mentions",
      preview_comments: "Preview comments saved",
      saved_ads: "Active ads saved from the library",
      ads_title: "Meta active ads",
      ads_note: "The official count and the IDs saved in the file are both shown. Where they differ, the missing IDs are not estimated. These snapshots stay in place when the date filter changes.",
      official: "Official count",
      listed: "Listed in the file",
      ids_complete: "Listed IDs match the official count",
      ids_gap: "Listed IDs do not cover the official count",
      more_pages: "The library said there is another page",
      one_page: "The library said there is no further page",
      timeline_title: "Launches, presenters and activities",
      no_activities: "No activities file yet.",
      prices_title: "Products and prices",
      prices_note: "Prices are out of scope for now. The table is ready for a prices file. Nothing here is estimated.",
      price: "Price",
      product: "Product",
      category: "Category",
      price_min: "Minimum price",
      price_max: "Maximum price",
      source: "Source",
      date: "Date",
      brand: "Brand",
      sentiment_title: "Sentiment and top topics",
      no_labels: "No labels file yet.",
      sentiment_split: "Sentiment",
      top_topics: "Top topics",
      by_campaign: "Sentiment by campaign",
      feed: "Labeled items",
      n_label: "Labeled items in this filter",
      no_campaign: "No campaign tag",
      compare_title: "Malee and competitors",
      compare_hint: "Counts use only rows inside the date filter. Account figures and the ad-library totals are snapshots. They keep their own collected date.",
      fb_posts: "Facebook page posts in the selected dates",
      x_mentions: "X public mentions in the selected dates",
      comments_saved: "Preview comments saved on those posts",
      ads_started: "Saved active ads with a start date in the selected dates",
      reaction_sum: "Facebook reactions added up, plain integers only",
      rounded_posts: "Posts whose reaction count is rounded on screen",
      x_likes: "X likes added up, plain integers only",
      snapshots: "Snapshots",
      account: "Account",
      followers: "Followers",
      following: "Following",
      account_posts: "Posts on the account",
      nov_posts: "November posts by this account",
      last_post: "Last post",
      role: "Role",
      coverage_title: "Data coverage",
      coverage_note: "This is the state of the files, not the date filter. Status words are complete, partial, no data, on hold, or parked.",
      no_coverage: "No coverage file yet.",
      open_source: "Open source",
      status_complete: "Complete",
      status_partial: "Partial",
      status_hold: "On hold",
      status_parked: "Parked",
      status_active: "Active",
      no_data: "no data",
      filter_empty: "Nothing in the collected files matches this filter.",
      us: "Us",
      checked: "Checked",
      needs_review: "Needs review",
      pending: "Pending",
      pilot_title: "Second check",
      pilot_intro: "Checked means the working label agrees with Checky. Needs review means it still differs. The note on a badge is the reason. Turning pilot mode off removes this box, the badges, and the feedback button.",
      agree: "Agree",
      disagree: "Disagree",
      pending_count: "Pending",
      agreement: "Agreement, agree among the labels marked agree or disagree",
      is_this_right: "Is this right?",
      note_placeholder: "Optional note",
      send: "Send",
      sent: "Sent",
      send_failed: "Could not send",
      close: "Close",
      method: "Method",
      topics: "Topics",
      campaign: "Campaign",
      score_with: "With presenter posts",
      score_without: "Without presenter posts",
      praise_line: "Presenter-only praise counts as positive while presenter posts are included. Turn off Include presenter-only praise to drop celebrity-only praise and keep the rest. The without-presenter score drops every fan post, including that praise.",
      how_adds: "How it adds up",
      baseline: "50 baseline",
      ups: "ups",
      downs: "downs",
      kpi_mentions: "Mentions",
      kpi_net: "Net sentiment",
      kpi_complaints: "Complaints",
      kpi_issue: "Top issue",
      kpi_sov: "Malee share of voice",
      drivers: "What moves the score",
      open_drivers: "Open a brand to see the drivers.",
      show_in_feed: "Show in feed",
      recency_new: "This week",
      recency_recent: "This month",
      recency_year: "This year",
      recency_old: "Older",
      recency_unk: "No date",
      alerts_title: "Alerts",
      recs_title: "Recommendations",
      severity: "Severity",
      owner: "Owner",
      risk: "Risk",
      act_now: "Now",
      act_30: "30-day",
      act_90: "90-day",
      support: "With",
      charts: "Charts",
      chart_sov: "Share of voice",
      chart_sent: "Sentiment by brand",
      chart_plat: "Platform mix",
      chart_time: "Mentions over time",
      chart_topics: "Complaint topics, Malee vs rivals",
      keywords: "Top topics",
      keyword_clear: "Clear topic",
      complaints_title: "Complaints tracker",
      complaint_rule: "Severity is the matching alert when this source is cited, otherwise high for a quality complaint, medium for other negative labels, and low for mixed. Owner is the recommendation team when this source is cited, otherwise the first matching topic.",
      issue: "Issue",
      mention_feed: "Mention feed",
      search: "Search",
      sort_new: "Newest",
      sort_old: "Oldest",
      sort_neg: "Negative first",
      export_csv: "Export CSV",
      print: "Print",
      translation: "English",
      feed_title: "Competitor feed",
      feed_hint: "Official brand posts on Facebook and TikTok. Public posts on X stay out until Include public/fan posts is on, and then only posts with a saved image or the top group in that window.",
      include_public: "Include public/fan posts",
      top_posts: "Top posts",
      post_feed: "Posts",
      open_post: "Open post",
      more: "More",
      less: "Less",
      window_current: "Current window",
      window_previous: "Previous window",
      window_all: "All collected",
      brand_cards: "Brand cards",
      quiet_last: "last post",
      partial_bound: "partial (lower bound)",
      posts_now: "Posts, current window",
      posts_prev: "Posts, previous window",
      no_image: "No image collected",
      views: "Views",
      views_as_shown: "Views, as shown",
      saves: "Saves",
      format_video: "video",
      format_photo: "photo",
      format_album: "album",
      format_carousel: "carousel",
      format_text: "text",
      eng_score: "Engagement",
      formula_lead: "Ranking formula",
      coverage_prev_title: "Previous window",
      coverage_prev_note: "Partial means the saved count is a lower bound. It is not a zero, and it is not a full count.",
      high: "High",
      medium: "Medium",
      low: "Low",
      none_side: "none",
      f_sort: "Sort",
      top_keep: "Missing counts are left out and are not treated as zero. Public posts kept for the feed are those with a saved image or the top 100 in that window by likes + reposts + replies + quotes.",
      chart_rivals: "Rivals",
      quiet_account: "Quiet in both windows.",
      kpi: "KPI",
      fell_most: "fell the most",
      also_fell: "also fell",
      rose_most: "rose the most",
      also_rose: "also rose",
      brief_none: "No brand score moved against the previous window.",
      indicative_only: "indicative only",
      based_on: "based on",
      items_word: "items",
      sources_link: "sources",
      sources_n: "{n} sources",
      moved_title: "What moved {brand}'s score",
      moved_link: "Same post as the attention card",
      above_avg: "above",
      below_avg: "below",
      heat_title: "Who posted most",
      heat_aria_public: "Which brands are behind this number",
      heat_panel_public: "Which brands are behind this",
      heat_hint: "Click a number to open its source, collected date, and method.",
      all_months: "All months",
      chart_tip: "Chart. Arrow keys show the number for each bar or point.",
      more_actions: "More actions ({n})",
      heat_rule: "Cell colour compares Malee with the average of the rival counts stored for that month and channel. A Malee cell is coloured only when that stored count is at least {ratio}× the average and the gap is at least {posts} posts, or {mentions} for public mentions. Green means Malee is clearly above that average. Red means Malee is clearly below. Every other cell stays plain. Rivals with no stored count are left out of the average. A partial count is a lower bound and stays in the average, marked unverified. It is not coloured and it is not treated as zero. A missing or zero average is not coloured. All months adds those stored monthly counts. It does not recount posts. A partial month keeps the total as a lower bound, and that total is not coloured. The small numbers under a total are the stored count for each month, oldest first. This average is derived. It is not a new collected figure.",
      month_pick: "Month",
      no_data_dash: "—",
      legend_malee_above: "Green: Malee clearly above the rival average",
      legend_malee_below: "Red: Malee clearly below the rival average",
      legend_plain: "Plain: inside the cutoff, a rival, partial, or no data",
      legend_cutoff: "Provisional cutoff: at least {ratio}× the rival average and a gap of {posts} posts, or {mentions} for public mentions. Partial and no-data cells are never coloured and are not counted as zero. A zero or missing average is not coloured.",
      legend_rival_above: "Rival above the average",
      legend_dash: "No stored count",
      snap_title: "Account snapshots",
      tag_presenter: "Presenter",
      theme_product: "Product",
      theme_campaign: "Campaign",
      theme_corporate: "Brand or corporate",
      top_content: "Top content",
      dedupe_note: "Records that cite the same post URL, ignoring a comment id, are one card. Every original sentence stays on that card. A spike that cites several posts stays its own card.",
      view_with_note: "Scores include presenter posts; praise for a presenter lifts the score.",
      view_with_nopraise: "Scores include presenter posts, except celebrity-only praise.",
      view_without_note: "Scores leave out presenter posts and presenter-only praise.",
      score_rule: "Score = sentiment 0 to 100. Healthy (provisional) means 60 or above. Watch (provisional) means 40 to 59. Below 40 is at risk (provisional). These bands are a reading aid in this page, not an agreed target.",
      star_note: "A star means the change is indicative only, because one of the two windows has fewer than 10 items.",
      decision: "Decision",
      should_owner: "Should this team take it on now?",
      owner_label: "Owner",
      suggested: "suggested",
      prices_yet: "Prices: no data yet",
      top_posts_title: "Top posts this window",
      open_original: "Open original",
      technical: "Technical detail",
      trend_title: "Trends",
      posting_activity: "Posting activity",
      period: "Period",
      status: "Status",
      note: "Note",
      trend_sentiment: "Sentiment score over time",
      trend_posts: "Brand's own posts per week",
      trend_own_note: "Posts the brand published.",
      trend_own_fb: "Facebook posts the brand published.",
      trend_own_tt: "TikTok posts the brand published.",
      trend_x_note: "People talking about the brand, not the brand posting.",
      show_numbers: "Show numbers",
      hide_numbers: "Hide numbers",
      month_title: "Marketing and talk by month",
      month_own: "What each brand posts",
      month_public: "What the public says",
      month_partial: "partial",
      month_none: "No gap versus us meets the provisional rule this month.",
      month_rule: "Provisional bands. A competitor is ahead of us when their count is at least 1.5 times Malee and the gap is at least 3 posts, or 10 for public mentions. We are ahead on the same rule the other way. A partial month, or a month with no data, is not compared and is not treated as zero. These bands are a reading aid, not an agreed target.",
      no_compare: "no Malee data to compare",
      vs_us: "vs us",
      malee_zero: "Malee 0",
      they_zero: "they 0",
      under_title: "We are under",
      ahead_title: "We are ahead",
      summary_ahead: "ahead of us",
      summary_behind: "behind us",
      summary_zero: "none",
      summary_none: "no complete month to compare",
      alert_under_own: "they are doing much more here, so we should check whether to step up",
      alert_under_public: "customers talk about them far more, so check whether it is a campaign or a complaint",
      alert_ahead: "we are ahead here, so keep it and do not overspend",
      legend_them: "red = competitor does more than us",
      legend_us: "green = we do more",
      legend_level: "grey = about level",
      legend_hatch: "hatched = no data",
      legend_partial: "≥ = partial month",
      month_all: "Show all months",
      month_six_pre: "Last",
      month_six_rest: "months",
      month_show_all: "Show all",
      month_show_less: "Show the top",
      x_official: "X official",
      x_public: "Public X",
      filter_x_own: "X (own posts)",
      month_filter: "Channel",
      channel_nodata: "No posts were collected for this channel, so every month is no data.",
      icon_credit: "Facebook, TikTok, X, and Instagram icons are from Simple Icons (CC0). Pantip and News use plain icons drawn for this page.",
      legend_less: "fewer",
      legend_more: "more",
      alert_boost_own: "a competitor is posting more here, so check our plan for the next month.",
      alert_boost_us: "our own posts rose, so review what ran before planning the next month.",
      alert_quiet: "our own posts dropped, so check the plan for the next month.",
      alert_public: "customers talk about it more, so check whether it is a campaign or a complaint (open the posts).",
      trend_note: "Only 2 months of labelled data so far; each refresh adds a point.",
      trend_layout: "Layout preview: the frame is ready, each refresh fills in real months.",
      no_data_yet: "no data yet",
      trend_zero: "0 posts in the collected file this week",
      trend_axis: "Plotted from",
      trend_span_last: "Last",
      trend_span_months: "months",
      tab_posts: "Posts and campaigns",
      tab_notes: "Data notes",
      see_evidence: "See evidence",
      word_up: "up",
      word_down: "down",
      word_flat: "flat",
      unverified: "[Unverified]",
      filters_fixed: "These overview figures are the stored counts for 31 Oct–30 Nov 2026 CE versus 1–30 Oct 2026 CE. They are not a recount through 1 Dec 2026. Filters do not change them.",
      scores_follow: "The score uses the filters. The change versus the previous window uses each item's labelled window, and it follows brand, channel, type, and the presenter switch.",
      actions_fixed: "These actions are drafted for the full collected window, 31 Oct–30 Nov 2026 CE. Filters do not change them.",
      scale_shared: "Shared scale",
      scale_own: "Scale 0–{n}, this chart only",
      collecting: "Collecting data, {n} months so far.",
      legend_status: "Green and red mean better or worse only, and only with an arrow, a sign, and a word.",
      band_short: "Healthy, Watch, and At risk are provisional bands, not an agreed target.",
      later: "Later steps",
      role_qa: "QA",
      role_care: "Customer Care",
      role_mkt: "Marketing",
      role_brand: "Brand",
      role_sales: "Sales",
      v1_title: "Tipco posted the most. Cocomax ran the loudest launch.",
      v1_find: "Tipco published {tipco} Facebook posts in this window. Malee published {malee}.",
      v1_why: "Cocomax Facebook engagement on the collected posts was {coco}, against Malee's {maleeEng}. That is the Billkin magnesium launch.",
      v1_act: "Brief the team on the Cocomax Plus Magnesium launch and the 21 baht 7-Eleven promo.",
      v2_title: "Yes. Put more into Facebook. Malee's own posting halved versus October.",
      v2_find: "Malee Facebook posts were {now}, down from {prev} in October.",
      v2_why: "In the same window Tipco posted {tipco}, Cocomax {coco}, and IF {ifn}. Malee is the quietest on Facebook.",
      v2_act: "Set a minimum cadence, for example 3 Facebook posts a week, for December.",
      v3_title: "Boost Facebook first. Malee's TikTok had no posts in this window.",
      v3_find: "Malee TikTok posts were {tt}. Tipco posted {tipcoTt} TikTok posts and {tipcoFb} Facebook posts.",
      v3_why: "Tipco TikTok views were {views}. Malee TikTok views were 0. Public X is mostly fan talk, not a channel to buy.",
      v3_act: "Set the December Facebook cadence first. A TikTok restart is the drafted 30-day step, not this week's buy.",
      v4_find: "Malee is at {score}, from {prev} in the previous window.",
      v4_why: "The highest score in this view is {name} at {high}.",
      v4_act: "Close the tea-coloured Malee Coco complaint as one preview, not a trend.",
      more_charts: "More score charts",
      campaign_notes_title: "Campaign notes from the briefing file",
      derived_title: "How the overview comparisons were derived",
      derived_body: "Facebook, TikTok, and X counts on the overview are the activity_by_brand values already stored in recommendations.json for the current window (31 Oct–30 Nov 2026) and the previous window (1–30 Oct 2026). Each count matches the post rows in data.json for that brand, channel, and window, and the figure button lists those rows. A stored zero uses the account source. Facebook engagement and TikTok views are the stored activity_by_brand fields and are not added up again; their button opens the evidence links saved with that recommendation. The score and the change versus the previous window use the same formula as the original page. Suggested dates are the collection date plus 14 days. View counts that Facebook showed as หมื่น or แสน stay that abbreviation in Thai. English rewrites หมื่น as ×10,000 and แสน as ×100,000. That is the same screen figure, not a new measurement, and those views are not summed.",
      partial_title: "October Facebook counts that are lower bounds",
      partial_intro: "The original file marks these previous-window Facebook figures as lower bounds. The numbers above are unchanged.",
      units_title: "Screen units",
      qa_title: "Check, bands, and how to read a comparison",
      attention_title: "Needs attention now",
      see_all_alerts: "See all alerts",
      alerts_count: "{n} alerts, shown as {c} cards",
      explorer_title: "Competitor content explorer",
      explorer_hint: "Posts run from the October window through 1 Dec 2026. These are hints, not trends.",
      explorer_themes: "Themes by platform",
      explorer_box: "Find a theme",
      explorer_placeholder: "Type a theme in Thai or English",
      explorer_empty: "No matching posts in the collected data.",
      explorer_common: "What these posts have in common",
      explorer_ideas: "Content ideas for Malee",
      explorer_hypothesis: "Suggestions based on {n} posts over 2 collected months. A hypothesis, not proof.",
      explorer_none_theme: "No theme rule is close to this search, so there is no idea to show.",
      explorer_unclass: "{n} posts matched no theme rule.",
      explorer_zero_theme: "Complaint-response rules matched 0 posts. No idea is grounded in a post.",
      explorer_filters: "Brand, channel, and type filters apply. The content range applies. Custom, or All dates in Filters, reaches both collected windows.",
      range_7: "Last 7 days",
      range_30: "Last 30 days",
      range_window: "This collected window (31 Oct–1 Dec)",
      range_custom: "Custom",
      range_note: "Last 7 days and last 30 days are counted back from the collection date, 1 Dec 2026 CE.",
      unlabelled_note: "{n} Facebook comments are not yet labelled. They are not counted as neutral.",
      feed_list: "Posts in this range",
      open_panel: "Details",
      median_low: "not enough posts for a median (n={n})",
      median_line: "{x} times this brand's median {metric} on {platform} in the current filter (n={n})",
      rank_line: "Rank {n} of {all} on {platform} by the engagement formula",
      comment_sent: "Comment sentiment",
      not_post_based: "This figure is not a list of posts.",
      malee_low: "Malee posted {n} posts in this range, so zeros mostly reflect low volume.",
      bxp_title: "Brand and platform",
      fol: "Fol.",
      likes_h: "Likes/reactions",
      views_h: "Views",
      avg_h: "Avg.",
      total_h: "Total",
      avg_note: "Average is (likes + reactions + comments + shares) divided by posts. A missing figure is left out, not treated as zero. This is not the ranking formula.",
      followers_note: "Followers are a snapshot. They do not change with the date range.",
      download: "Download CSV",
      listed_n: "{n} posts",
      show_list: "Show the list",
      filter_date: "Date",
      filter_brand: "Brand",
      filter_platform: "Platform",
      filter_7: "7 days",
      filter_30: "30 days",
      filter_all: "All",
      not_collected: "not collected",
      sort_label: "Sort",
      sort_new: "Newest",
      sort_views: "Most views",
      sort_likes: "Most likes",
      sort_eng: "Engagement rank",
      more_bi: "More · เพิ่ม",
      less_bi: "Less · ย่อ",
      no_image: "Image not collected · ไม่มีรูป",
      analysis_bi: "Analysis · วิเคราะห์",
      why_worked: "Why it worked",
      key_learning: "Key learning",
      rec_malee: "Recommendation for Malee",
      ai_unverified: "[Unverified] written by AI",
      ours: "ours",
      top_strip: "Top posts",
      views_partial: "TikTok only · Facebook views not collected",
      score_chips_note: "Scores use 31 Oct–30 Nov 2026; the content date chips do not change them.",
      score_read: "How to read these scores",
      thumbs_note: "Thumbnails are copies of public post pictures collected 2 Dec 2026 by CI. The written analyses are by AI and are [Unverified].",
      why_legal: "Why Legal? Thai FDA (อย.) rules limit health and nutrient claims on food and drink, so check wording with Legal before using it.",
      bxp_scroll_hint: "Scroll sideways to see the rest of the table.",
      edit_filters: "Edit filters",
      date_posts_only: "Scores and alerts use 31 Oct–30 Nov 2026; the date chips change Posts only.",
      back: "Back",
      back_table: "Back to table",
      show_full_table: "Show full table",
      theme_pick: "Themes",
      theme_hint: "Pick one or more themes. Nothing is selected yet.",
      theme_none: "Pick a theme to see its counts and examples.",
      show_all_n: "Show all {n} posts",
      gap_themes: "Gap themes",
      score_tiktok_only: "Scores are labelled on Facebook posts only; no TikTok score yet.",
      window_caption: "Window: {w}",
      counts_differ: "Counts differ slightly between sections because each uses its own date window.",
      more_detail: "More detail",
      notes_rules: "How the theme words are matched",
      attention_top: "Top {n} of {all} alerts",
      labels_new_note: "137 Facebook comments were labelled on 1 Dec 2026: 91 by keyword rules and 46 by AI judgement. Unclear short comments were set to neutral, as before. Checky was not run. These labels are included in the counts when the comment's post date is in the view. [Unverified]",
      window_truth: "The content range is counted from 1 Dec 2026. The score change is still the labelled current window versus 1–30 Oct 2026. Comments with no label are not in the score. The overview post counts are the stored activity figures for 31 Oct–30 Nov, not a recount through 1 Dec.",
      focus_title: "What each brand posted",
      focus_zero: "0 posts in this range",
      focus_partial: "0 is not a measured zero. The Facebook fetch can skip posts.",
      focus_change_note: "A change in a rival's post count is not better or worse. Only Malee's own change is coloured.",
      focus_vs: "vs the previous {n} days",
      focus_themes: "Themes",
      gap_title: "Themes, rivals and Malee",
      gap_vs: "Rivals vs Malee",
      gap_marker: "Gap: {n} of 4 rivals post this, Malee 0",
      gap_only: "Malee only",
      gap_banner: "Not enough data to call gaps (n={n} posts from rivals)",
      gap_rule: "A gap is marked when at least 3 of 4 rivals have 2 or more posts in the theme and Malee has 0, and only when at least 3 rivals have 5 or more posts in the range. Otherwise the counts stay and the marker is left off. Themes are keyword buckets.",
      format_table: "Formats",
      thin: "Not enough data (n={n})",
      praise_title: "Praise and complaints",
      praise_window: "Labelled items in the current window, not cut by the range above. A comment date is the parent post date. Comments that are not yet labelled are not in this table.",
      neu: "Neutral",
      praise_pos: "Positive",
      praise_neg: "Negative",
      praise_presenter: "Presenter only",
      praise_people: "People praise",
      praise_complain: "People complain about",
      praise_other: "Other / no listed topic",
      praise_rule: "Topics can overlap, so the topic rows may add up to more than the total. Other is the items with none of the listed topics.",
      topic_taste: "taste",
      topic_availability: "availability",
      topic_price: "price",
      topic_packaging: "packaging",
      topic_health: "health",
      topic_promo: "promo",
      caption_limit: "Facebook captions are stored to 200 characters, so a theme keyword after that is missed.",
      showing_n: "Showing {n} of {all}",
      explorer_keyword: "Theme names are keyword buckets",
      theme_product_flavour: "Flavour showcase",
      theme_product_taste: "Taste claim",
      theme_product_health: "Health claim",
      theme_product_occasion: "When to drink",
      theme_product_pack: "Pack or size",
      theme_product_general: "Product (general)",
      product_general_rule: "Only when the caption matches these broad product words and none of the flavour, taste, health, occasion, or pack rules.",
      theme_promo: "Promo",
      theme_new_product: "New product",
      theme_recipe: "Recipe or usage",
      theme_presenter: "Celebrity or presenter",
      theme_where_to_buy: "Where to buy",
      theme_seasonal: "Seasonal",
      theme_complaint_response: "Complaint response",
      theme_rank: "Engagement sum",
      theme_with_figure: "posts with an engagement figure",
      theme_left_out: "Posts without a figure are counted and left out of the sum.",
      format_missing: "Format not recorded",
      posts_word: "posts",
      views_word: "views",
      now_word: "now",
      in_october: "in October",
      score_axis: "Score"
    },
    th: {
      eyebrow: "ข้อมูลคู่แข่ง",
      tagline: "มาลี กรุ๊ป สำหรับนักวิเคราะห์ธุรกิจ หัวหน้าทีม และการประชุมผู้บริหาร",
      collected: "วันที่เก็บ",
      nav_summary: "สรุป",
      nav_frequency: "ความถี่",
      nav_timeline: "ไทม์ไลน์",
      nav_prices: "ราคา",
      nav_sentiment: "ความรู้สึก",
      nav_compare: "เปรียบเทียบ",
      nav_coverage: "ความครอบคลุม",
      nav_methods: "เกี่ยวกับข้อมูล",
      tab_overview: "ภาพรวม",
      tab_scores: "คะแนน",
      tab_sentiment: "คะแนน",
      tab_campaigns: "แคมเปญและไทม์ไลน์",
      tab_timeline: "ไทม์ไลน์",
      tab_prices: "ราคา",
      tab_coverage: "แหล่งข้อมูล",
      tab_feed: "ฟีด",
      actions_title: "สิ่งที่ควรทำสัปดาห์นี้",
      see_detail: "ดูรายละเอียด",
      details_toggle: "รายละเอียด",
      actions_do: "ทำอะไร",
      actions_why: "เพราะอะไร",
      score_all: "ทุกโพสต์",
      score_nofan: "ความรู้สึกต่อสินค้า (ไม่นับผลพรีเซนเตอร์)",
      praise_on: "รวมคำชมเฉพาะพรีเซนเตอร์",
      presenter_tag: "พรีเซนเตอร์",
      rule_note: "ของความเห็นที่ไม่ตรงกัน เป็นกฎคำชมพรีเซนเตอร์เท่านั้น Checky มาร์กว่ากลางๆ ป้ายที่ใช้อยู่คงไว้เป็นเชิงบวก",
      checky_file: "ผลการตรวจของ Checky",
      indicative: "ใช้ดูแนวทางเท่านั้น",
      vs_period: "เทียบช่วงก่อน",
      prev_window: "30 วัน",
      driving: "อะไรเป็นตัวขับ",
      why_score: "ทำไมได้คะแนนนี้",
      lifted: "ดันขึ้น",
      pulled: "ดึงลง",
      complaints: "เรื่องร้องเรียน",
      trend: "คะแนนรายสัปดาห์",
      trend_empty: "ยังมีสัปดาห์ไม่พอสำหรับแนวโน้ม",
      healthy: "ดี",
      watch: "เฝ้าระวัง",
      risk: "เสี่ยง",
      open_brand: "เปิดแบรนด์นี้",
      filters: "ตัวกรอง",
      all: "ทั้งหมด",
      from: "จาก",
      to: "ถึง",
      brands: "แบรนด์",
      channel: "ช่องทาง",
      type: "ประเภท",
      presenter_on: "รวมโพสต์พรีเซนเตอร์",
      reset: "ล้างตัวกรอง",
      all_dates: "ทุกวันที่เก็บมา",
      showing: "กำลังดู",
      summary_title: "สรุปสำหรับผู้บริหาร",
      summary_hint: "ประเด็นสำคัญในช่วงของบรีฟ แต่ละตัวเลขเปิดแหล่งที่มา วันที่เก็บ และวิธีเก็บ",
      so_what: "แล้วอย่างไร",
      then_what: "ทำอะไรต่อ",
      evidence: "หลักฐาน",
      no_summary: "ยังไม่มีไฟล์บรีฟ",
      freq_title: "ความถี่แคมเปญและโพสต์",
      freq_hint: "โพสต์ที่อยู่ในไฟล์ที่เก็บมา แยกตามแบรนด์ ช่องทาง และสัปดาห์ สัปดาห์ที่ไม่มีแถวจะไม่ถูกแสดง ช่องว่างไม่ใช่ศูนย์ที่วัดได้",
      week_of: "สัปดาห์ของ",
      monday: "สัปดาห์เริ่มวันจันทร์ ตามเวลาไทย",
      no_posts: "ไม่มีโพสต์ในไฟล์สำหรับตัวกรองนี้",
      reactions: "ปฏิกิริยา",
      comments: "คอมเมนต์",
      shares: "แชร์",
      likes: "ถูกใจ",
      reposts: "รีโพสต์",
      replies: "ตอบกลับ",
      quotes: "โควต",
      impressions: "อิมเพรสชัน ตามที่ระบบส่งมา",
      hold_title: "อินสตาแกรม",
      hold_note: "เฉพาะผู้ติดตาม และพักไว้ ตัวเลขนี้คือยอดบนโปรไฟล์จากการทดสอบการเข้าถึง ไม่ใช่ฟีดโพสต์ ถ้าข้อความบนหน้ากับข้อมูลในหน้าไม่ตรงกัน จะแสดงทั้งสองตัว โพสต์ติ๊กต็อกถูกเก็บแล้ว และอยู่ในฟีดคู่แข่ง",
      hold_pill: "เฉพาะผู้ติดตาม พักไว้",
      followers_json: "ผู้ติดตามในข้อมูลของหน้า",
      profile_posts: "โพสต์บนโปรไฟล์",
      caveat_title: "วิธีอ่านหน้านี้",
      caveat_x: "ปริมาณบน X มาจากกระแสแฟนเป็นหลัก ยอดที่มากกว่าไม่ได้แปลว่าแคมเปญของแบรนด์ใหญ่กว่า และแบรนด์ต่างๆ เทียบกันตรงๆ ไม่ได้",
      caveat_comments: "คอมเมนต์เฟซบุ๊กเป็นแค่ตัวอย่าง ประมาณ 10 ต่อโพสต์ ไม่ใช่ทั้งเธรด",
      caveat_ads: "รายการโฆษณาของทิปโก้มีแค่หน้าแรก ไม่มีการประมาณรหัสที่ขาด",
      caveat_labels: "ป้ายในช่วงปัจจุบันถูกเทียบกับ Checky แล้ว ป้ายที่ยังเป็นรอตรวจจะติดป้ายรอตรวจ ความรู้สึกที่นี่คือป้ายที่ใช้ทำงาน",
      fb_metrics_as_shown: "ตามที่เห็นบนโพสต์",
      active_meta_ads_matching: "โฆษณาที่กำลังทำงานที่ตรงกัน",
      labeled_items: "รายการที่ติดป้าย",
      cant_open: "เปิดไม่ไหว",
      sent_positive: "เชิงบวก",
      sent_neutral: "กลางๆ",
      sent_negative: "เชิงลบ",
      sent_mixed: "ปนกัน",
      sentiment_hint: "n คือจำนวนรายการที่ติดป้ายในช่วงตัวกรองนี้ กดที่ n เพื่อดูรายการเหล่านั้น",
      page_posts: "โพสต์เพจและการพูดถึงสาธารณะ",
      preview_comments: "คอมเมนต์ตัวอย่างที่เก็บไว้",
      saved_ads: "โฆษณาที่กำลังทำงานที่บันทึกจากคลัง",
      ads_title: "โฆษณา Meta ที่กำลังทำงาน",
      ads_note: "แสดงทั้งจำนวนตามระบบและรหัสที่อยู่ในไฟล์ ถ้าสองตัวไม่ตรงกัน จะไม่ประมาณรหัสที่ขาด ภาพนี้ไม่ขยับตามตัวกรองวันที่",
      official: "จำนวนตามระบบ",
      listed: "ที่อยู่ในไฟล์",
      ids_complete: "รหัสที่เก็บมาครบตามจำนวนของระบบ",
      ids_gap: "รหัสที่เก็บมายังไม่ครอบคลุมจำนวนของระบบ",
      more_pages: "คลังบอกว่ายังมีหน้าถัดไป",
      one_page: "คลังบอกว่าไม่มีหน้าถัดไป",
      timeline_title: "การเปิดตัว พรีเซนเตอร์ และกิจกรรม",
      no_activities: "ยังไม่มีไฟล์กิจกรรม",
      prices_title: "สินค้าและราคา",
      prices_note: "ราคายังไม่เก็บในรอบนี้ ตารางพร้อมแล้วเมื่อมีไฟล์ราคา ไม่มีการประมาณราคา",
      price: "ราคา",
      product: "สินค้า",
      category: "หมวด",
      price_min: "ราคาต่ำสุด",
      price_max: "ราคาสูงสุด",
      source: "แหล่ง",
      date: "วันที่",
      brand: "แบรนด์",
      sentiment_title: "ความรู้สึกและหัวข้อที่พูดถึง",
      no_labels: "ยังไม่มีไฟล์ป้ายกำกับ",
      sentiment_split: "ความรู้สึก",
      top_topics: "หัวข้อที่พูดถึงมาก",
      by_campaign: "ความรู้สึกตามแคมเปญ",
      feed: "รายการที่ติดป้าย",
      n_label: "รายการที่ติดป้ายในช่วงตัวกรองนี้",
      no_campaign: "ไม่มีป้ายแคมเปญ",
      compare_title: "มาลีเทียบกับคู่แข่ง",
      compare_hint: "จำนวนนับเฉพาะแถวที่อยู่ในช่วงวันที่ ตัวเลขบัญชีและยอดคลังโฆษณาเป็นภาพ ณ วันที่เก็บของมันเอง",
      fb_posts: "โพสต์เพจเฟซบุ๊กในช่วงวันที่ที่เลือก",
      x_mentions: "การพูดถึงสาธารณะบน X ในช่วงวันที่ที่เลือก",
      comments_saved: "คอมเมนต์ตัวอย่างที่เก็บจากโพสต์เหล่านั้น",
      ads_started: "โฆษณาที่กำลังทำงานในไฟล์ ที่วันเริ่มอยู่ในช่วงวันที่ที่เลือก",
      reaction_sum: "ผลบวกปฏิกิริยาเฟซบุ๊ก เฉพาะจำนวนเต็มธรรมดา",
      rounded_posts: "โพสต์ที่จำนวนปฏิกิริยาถูกปัดบนหน้าจอ",
      x_likes: "ผลบวกถูกใจบน X เฉพาะจำนวนเต็มธรรมดา",
      snapshots: "ภาพ ณ วันที่เก็บ",
      account: "บัญชี",
      followers: "ผู้ติดตาม",
      following: "กำลังติดตาม",
      account_posts: "โพสต์บนบัญชี",
      nov_posts: "โพสต์เดือนพฤศจิกายนของบัญชีนี้",
      last_post: "โพสต์ล่าสุด",
      role: "บทบาท",
      coverage_title: "ความครอบคลุมของข้อมูล",
      coverage_note: "นี่คือสถานะของไฟล์ ไม่ใช่ตัวกรองวันที่ สถานะมี ครบ บางส่วน ไม่มีข้อมูล พักไว้ หรือยังไม่เปิด",
      no_coverage: "ยังไม่มีไฟล์ความครอบคลุม",
      open_source: "เปิดแหล่งที่มา",
      status_complete: "ครบ",
      status_partial: "บางส่วน",
      status_hold: "พักไว้",
      status_parked: "ยังไม่เปิด",
      status_active: "ใช้งาน",
      no_data: "ไม่มีข้อมูล",
      filter_empty: "ไม่มีแถวในไฟล์ที่ตรงกับตัวกรองนี้",
      us: "เรา",
      checked: "ตรวจแล้ว",
      needs_review: "ต้องทบทวน",
      pending: "รอตรวจ",
      pilot_title: "การตรวจซ้ำ",
      pilot_intro: "ตรวจแล้ว หมายถึงป้ายที่ใช้อยู่ตรงกับ Checky ต้องทบทวน หมายถึงยังไม่ตรง ข้อความบนป้ายคือเหตุผล ปิดโหมดทดลองแล้วกล่องนี้ ป้าย และปุ่มส่งความเห็นจะหายไป",
      agree: "เห็นด้วย",
      disagree: "ไม่เห็นด้วย",
      pending_count: "รอตรวจ",
      agreement: "อัตราที่เห็นตรงกัน คือจำนวนที่เห็นด้วย เทียบกับป้ายที่ถูกมาร์กว่าเห็นด้วยหรือไม่เห็นด้วย",
      is_this_right: "ข้อมูลนี้ถูกไหม",
      note_placeholder: "บันทึกเพิ่ม ถ้ามี",
      send: "ส่ง",
      sent: "ส่งแล้ว",
      send_failed: "ส่งไม่สำเร็จ",
      close: "ปิด",
      method: "วิธีเก็บ",
      topics: "หัวข้อ",
      campaign: "แคมเปญ",
      score_with: "รวมโพสต์พรีเซนเตอร์",
      score_without: "ไม่รวมโพสต์พรีเซนเตอร์",
      praise_line: "คำชมเฉพาะพรีเซนเตอร์นับเป็นเชิงบวกเมื่อรวมโพสต์พรีเซนเตอร์อยู่ ปิด รวมคำชมเฉพาะพรีเซนเตอร์ เพื่อตัดคำชมคนดังและเก็บที่เหลือ คะแนนแบบไม่รวมพรีเซนเตอร์ตัดโพสต์แฟนทั้งหมด รวมคำชมนั้นด้วย",
      how_adds: "คิดคะแนนอย่างไร",
      baseline: "ฐาน 50",
      ups: "ส่วนที่ดันขึ้น",
      downs: "ส่วนที่ดึงลง",
      kpi_mentions: "การพูดถึง",
      kpi_net: "ความรู้สึกสุทธิ",
      kpi_complaints: "คำร้องเรียน",
      kpi_issue: "ประเด็นหลัก",
      kpi_sov: "สัดส่วนเสียงของมาลี",
      drivers: "อะไรขยับคะแนน",
      open_drivers: "เปิดแบรนด์เพื่อดูตัวขับ",
      show_in_feed: "ดูในฟีด",
      recency_new: "สัปดาห์นี้",
      recency_recent: "เดือนนี้",
      recency_year: "ปีนี้",
      recency_old: "เก่ากว่า",
      recency_unk: "ไม่มีวันที่",
      alerts_title: "การแจ้งเตือน",
      recs_title: "ข้อเสนอแนะ",
      severity: "ความรุนแรง",
      owner: "ผู้รับผิดชอบ",
      risk: "ความเสี่ยง",
      act_now: "ตอนนี้",
      act_30: "30 วัน",
      act_90: "90 วัน",
      support: "ร่วมกับ",
      charts: "กราฟ",
      chart_sov: "สัดส่วนการพูดถึง",
      chart_sent: "ความรู้สึกตามแบรนด์",
      chart_plat: "สัดส่วนแพลตฟอร์ม",
      chart_time: "การพูดถึงตามเวลา",
      chart_topics: "หัวข้อร้องเรียน มาลีเทียบคู่แข่ง",
      keywords: "หัวข้อที่พูดถึง",
      keyword_clear: "ล้างหัวข้อ",
      complaints_title: "ตารางคำร้องเรียน",
      complaint_rule: "ความรุนแรงใช้ค่าจากการแจ้งเตือนถ้ารายการนี้อยู่ในหลักฐาน ไม่งั้นสูงเมื่อเป็นร้องเรียนคุณภาพ กลางเมื่อเชิงลบอื่น และต่ำเมื่อปนกัน ผู้รับผิดชอบใช้ทีมในข้อเสนอแนะถ้ารายการนี้ถูกอ้าง ไม่งั้นใช้หัวข้อแรกที่ตรง",
      issue: "ประเด็น",
      mention_feed: "ฟีดการพูดถึง",
      search: "ค้นหา",
      sort_new: "ใหม่สุด",
      sort_old: "เก่าสุด",
      sort_neg: "เชิงลบก่อน",
      export_csv: "ส่งออก CSV",
      print: "พิมพ์",
      translation: "ภาษาอังกฤษ",
      feed_title: "ฟีดคู่แข่ง",
      feed_hint: "โพสต์ทางการบนเฟซบุ๊กและติ๊กต็อก โพสต์สาธารณะบน X จะไม่ขึ้นจนกว่าจะเปิด รวมโพสต์สาธารณะและแฟน และเมื่อเปิดแล้วจะเอาเฉพาะโพสต์ที่มีรูปที่เก็บไว้ หรือกลุ่มบนสุดของช่วงนั้น",
      include_public: "รวมโพสต์สาธารณะและแฟน",
      top_posts: "โพสต์เด่น",
      post_feed: "โพสต์",
      open_post: "เปิดโพสต์",
      more: "เพิ่มเติม",
      less: "ย่อ",
      window_current: "ช่วงปัจจุบัน",
      window_previous: "ช่วงก่อนหน้า",
      window_all: "ทั้งหมดที่เก็บ",
      brand_cards: "การ์ดแบรนด์",
      quiet_last: "โพสต์ล่าสุด",
      partial_bound: "บางส่วน (ขอบล่าง)",
      posts_now: "โพสต์ ช่วงปัจจุบัน",
      posts_prev: "โพสต์ ช่วงก่อนหน้า",
      no_image: "ไม่ได้เก็บรูป",
      views: "ยอดดู",
      views_as_shown: "ยอดดู ตามที่เห็น",
      saves: "บันทึก",
      format_video: "วิดีโอ",
      format_photo: "รูป",
      format_album: "อัลบั้ม",
      format_carousel: "คารูเซล",
      format_text: "ข้อความ",
      eng_score: "การมีส่วนร่วม",
      formula_lead: "สูตรจัดอันดับ",
      coverage_prev_title: "ช่วงก่อนหน้า",
      coverage_prev_note: "บางส่วน หมายถึงจำนวนที่เก็บได้เป็นขอบล่าง ไม่ใช่ศูนย์ และไม่ใช่จำนวนเต็ม",
      high: "สูง",
      medium: "กลาง",
      low: "ต่ำ",
      none_side: "ไม่มี",
      f_sort: "เรียง",
      top_keep: "จำนวนที่ไม่มีไม่ถูกนับ และไม่ถูกใส่เป็นศูนย์ โพสต์สาธารณะที่อยู่ในฟีดคือโพสต์ที่มีรูปที่เก็บไว้ หรือ 100 อันดับแรกของช่วงนั้น จากถูกใจ + รีโพสต์ + ตอบกลับ + โควต",
      chart_rivals: "คู่แข่ง",
      quiet_account: "เงียบทั้งสองช่วง",
      kpi: "ตัวชี้วัด",
      fell_most: "ลดมากที่สุด",
      also_fell: "ก็ลด",
      rose_most: "เพิ่มมากที่สุด",
      also_rose: "ก็เพิ่ม",
      brief_none: "ไม่มีแบรนด์ที่คะแนนขยับจากช่วงก่อน",
      indicative_only: "ใช้ดูแนวทางเท่านั้น",
      based_on: "จาก",
      items_word: "รายการ",
      sources_link: "แหล่งที่มา",
      sources_n: "{n} แหล่งที่มา",
      moved_title: "อะไรขยับคะแนนของ {brand}",
      moved_link: "โพสต์เดียวกับการ์ดที่ต้องดู",
      above_avg: "เหนือค่าเฉลี่ย",
      below_avg: "ต่ำกว่าค่าเฉลี่ย",
      heat_title: "ใครโพสต์มากสุด",
      heat_aria_public: "แบรนด์ใดอยู่หลังตัวเลขนี้",
      heat_panel_public: "แบรนด์ใดอยู่เบื้องหลัง",
      heat_hint: "คลิกตัวเลขเพื่อเปิดแหล่งที่มา วันที่เก็บ และวิธีเก็บ",
      all_months: "ทุกเดือน",
      chart_tip: "กราฟ ปุ่มลูกศรแสดงตัวเลขของแต่ละแท่งหรือจุด",
      more_actions: "การดำเนินการเพิ่มเติม ({n})",
      heat_rule: "สีช่องเทียบมาลีกับค่าเฉลี่ยของจำนวนคู่แข่งที่เก็บไว้ในเดือนและช่องทางนั้น ช่องของมาลีจะลงสีเมื่อจำนวนที่เก็บไว้อย่างน้อย {ratio} เท่าของค่าเฉลี่ย และห่างอย่างน้อย {posts} โพสต์ หรือ {mentions} สำหรับการพูดถึงสาธารณะ เขียวหมายถึงมาลีสูงกว่าค่าเฉลี่ยนั้นชัด แดงหมายถึงมาลีต่ำกว่าชัด ช่องอื่นเป็นสีธรรมดา คู่แข่งที่ไม่มีจำนวนที่เก็บไว้ไม่ถูกใส่ในค่าเฉลี่ย จำนวนบางส่วนเป็นขอบล่างและยังอยู่ในค่าเฉลี่ย พร้อมเครื่องหมายยังไม่ยืนยัน ไม่ถูกใส่สี และไม่ถูกนับเป็นศูนย์ ค่าเฉลี่ยที่ไม่มีหรือเป็นศูนย์ไม่ถูกใส่สี ทุกเดือนบวกจำนวนรายเดือนที่เก็บไว้ ไม่ได้นับโพสต์ใหม่ เดือนที่เป็นบางส่วนทำให้ยอดรวมยังเป็นขอบล่าง และยอดรวมนั้นไม่ถูกใส่สี ตัวเลขเล็กใต้ยอดรวมคือจำนวนที่เก็บไว้ของแต่ละเดือน จากเก่าไปใหม่ ค่าเฉลี่ยนี้คำนวณเพิ่ม ไม่ใช่ตัวเลขที่เก็บมาใหม่",
      month_pick: "เดือน",
      no_data_dash: "—",
      legend_malee_above: "เขียว: มาลีสูงกว่าค่าเฉลี่ยคู่แข่งชัดเจน",
      legend_malee_below: "แดง: มาลีต่ำกว่าค่าเฉลี่ยคู่แข่งชัดเจน",
      legend_plain: "สีธรรมดา: ยังไม่ถึงเกณฑ์ เป็นคู่แข่ง บางส่วน หรือไม่มีข้อมูล",
      legend_cutoff: "เกณฑ์ชั่วคราว: อย่างน้อย {ratio} เท่าของค่าเฉลี่ยคู่แข่ง และห่างอย่างน้อย {posts} โพสต์ หรือ {mentions} สำหรับการพูดถึงสาธารณะ ช่องที่บางส่วนหรือไม่มีข้อมูลไม่ถูกใส่สี และไม่ถูกนับเป็นศูนย์ ค่าเฉลี่ยที่เป็นศูนย์หรือไม่มีไม่ถูกใส่สี",
      legend_rival_above: "คู่แข่งสูงกว่าค่าเฉลี่ย",
      legend_dash: "ไม่มีจำนวนที่เก็บไว้",
      snap_title: "ภาพรวมบัญชี",
      tag_presenter: "พรีเซนเตอร์",
      theme_product: "สินค้า",
      theme_campaign: "แคมเปญ",
      theme_corporate: "แบรนด์หรือองค์กร",
      top_content: "เนื้อหาเด่น",
      dedupe_note: "รายการที่อ้างโพสต์เดียวกัน โดยไม่สนรหัสคอมเมนต์ รวมเป็นการ์ดเดียว ทุกประโยคเดิมอยู่บนการ์ดนั้น การแจ้งเตือนที่ยอดพุ่งและอ้างหลายโพสต์ยังเป็นการ์ดของตัวเอง",
      view_with_note: "คะแนนรวมโพสต์พรีเซนเตอร์ คำชมพรีเซนเตอร์ดันคะแนนขึ้น",
      view_with_nopraise: "คะแนนรวมโพสต์พรีเซนเตอร์ แต่ไม่รวมคำชมเฉพาะตัวพรีเซนเตอร์",
      view_without_note: "คะแนนไม่รวมโพสต์พรีเซนเตอร์และคำชมเฉพาะพรีเซนเตอร์",
      score_rule: "คะแนน = ความรู้สึก 0 ถึง 100 ดี (ชั่วคราว) หมายถึง 60 ขึ้นไป เฝ้าระวัง (ชั่วคราว) หมายถึง 40 ถึง 59 ต่ำกว่า 40 คือเสี่ยง (ชั่วคราว) เกณฑ์นี้เป็นตัวช่วยอ่านในหน้านี้ ไม่ใช่เป้าหมายที่ตกลงกันแล้ว",
      star_note: "ดอกจันหมายถึงส่วนต่างใช้ดูแนวทางเท่านั้น เพราะช่วงใดช่วงหนึ่งมีไม่ถึง 10 รายการ",
      decision: "การตัดสินใจที่",
      should_owner: "ทีมนี้ควรลงมือตอนนี้หรือไม่",
      owner_label: "ผู้รับผิดชอบ",
      suggested: "วันที่แนะนำ",
      prices_yet: "ราคา: ยังไม่มีข้อมูล",
      top_posts_title: "โพสต์เด่นในช่วงนี้",
      open_original: "เปิดต้นฉบับ",
      technical: "รายละเอียดทางเทคนิค",
      trend_title: "แนวโน้ม",
      posting_activity: "กิจกรรมการโพสต์",
      period: "ช่วง",
      status: "สถานะ",
      note: "หมายเหตุ",
      trend_sentiment: "คะแนนความรู้สึกตามเวลา",
      trend_posts: "โพสต์ของแบรนด์เองต่อสัปดาห์",
      trend_own_note: "โพสต์ที่แบรนด์เผยแพร่",
      trend_own_fb: "โพสต์เฟซบุ๊กที่แบรนด์เผยแพร่",
      trend_own_tt: "โพสต์ติ๊กต็อกที่แบรนด์เผยแพร่",
      trend_x_note: "คนพูดถึงแบรนด์ ไม่ใช่แบรนด์เป็นคนโพสต์",
      show_numbers: "แสดงตัวเลข",
      hide_numbers: "ซ่อนตัวเลข",
      month_title: "การตลาดและการพูดถึงรายเดือน",
      month_own: "สิ่งที่แต่ละแบรนด์โพสต์",
      month_public: "สิ่งที่คนพูดถึง",
      month_partial: "บางส่วน",
      month_none: "เดือนนี้ไม่มีช่องว่างเทียบกับเราที่เข้าเกณฑ์ชั่วคราว",
      month_rule: "เกณฑ์ชั่วคราว คู่แข่งมากกว่าเราเมื่อจำนวนอย่างน้อย 1.5 เท่าของมาลี และห่างอย่างน้อย 3 โพสต์ หรือ 10 สำหรับการพูดถึงสาธารณะ เรามากกว่าเมื่อเข้าเกณฑ์เดียวกันในทางกลับกัน เดือนที่เก็บไม่ครบหรือไม่มีข้อมูลไม่ถูกนำมาเทียบ และไม่ถูกนับเป็นศูนย์ เกณฑ์นี้เป็นตัวช่วยอ่าน ไม่ใช่เป้าหมายที่ตกลงกันแล้ว",
      no_compare: "ไม่มีข้อมูลมาลีให้เทียบ",
      vs_us: "เทียบกับเรา",
      malee_zero: "มาลี 0",
      they_zero: "เขา 0",
      under_title: "เราตามหลัง",
      ahead_title: "เราอยู่ข้างหน้า",
      summary_ahead: "มากกว่าเรา",
      summary_behind: "น้อยกว่าเรา",
      summary_zero: "ไม่มี",
      summary_none: "ไม่มีเดือนที่เก็บครบให้เทียบ",
      alert_under_own: "เขาทำมากกว่าเราชัดเจนที่นี่ ดังนั้นควรตรวจว่าเราจะเพิ่มหรือไม่",
      alert_under_public: "คนพูดถึงเขามากกว่าเราชัดเจน ดังนั้นเปิดโพสต์ดูว่าเป็นแคมเปญหรือเรื่องร้องเรียน",
      alert_ahead: "เราอยู่ข้างหน้าที่นี่ ดังนั้นคงไว้ และไม่ต้องทุ่มเพิ่ม",
      legend_them: "แดง = คู่แข่งทำมากกว่าเรา",
      legend_us: "เขียว = เราทำมากกว่า",
      legend_level: "เทา = พอๆ กัน",
      legend_hatch: "ลาย = ไม่มีข้อมูล",
      legend_partial: "≥ = เดือนที่เก็บไม่ครบ",
      month_all: "แสดงทุกเดือน",
      month_six_pre: "ล่าสุด",
      month_six_rest: "เดือน",
      month_show_all: "แสดงทั้งหมด",
      month_show_less: "แสดงอันดับแรก",
      x_official: "X บัญชีทางการ",
      x_public: "X สาธารณะ",
      filter_x_own: "X (โพสต์ของแบรนด์)",
      month_filter: "ช่องทาง",
      channel_nodata: "ช่องนี้ไม่ได้เก็บโพสต์ ดังนั้นทุกเดือนจึงไม่มีข้อมูล",
      icon_credit: "ไอคอนเฟซบุ๊ก ติ๊กต็อก X และอินสตาแกรมมาจาก Simple Icons (CC0) พันทิปและข่าวใช้ไอคอนเรียบง่ายที่วาดสำหรับหน้านี้",
      legend_less: "น้อย",
      legend_more: "มาก",
      alert_boost_own: "คู่แข่งโพสต์มากขึ้นที่นี่ ดังนั้นตรวจแผนของเราสำหรับเดือนถัดไป",
      alert_boost_us: "โพสต์ของเราเพิ่มขึ้น ดังนั้นดูก่อนว่าเดือนนี้ทำอะไร แล้วค่อยวางแผนเดือนถัดไป",
      alert_quiet: "โพสต์ของเราลดลง ดังนั้นตรวจแผนสำหรับเดือนถัดไป",
      alert_public: "คนพูดถึงมากขึ้น ดังนั้นเปิดโพสต์ดูว่าเป็นแคมเปญหรือเรื่องร้องเรียน",
      trend_note: "ตอนนี้มีป้ายกำกับเพียง 2 เดือน แต่ละครั้งที่รีเฟรชจะเพิ่มหนึ่งจุด",
      trend_layout: "โครงร่างพร้อมแล้ว แต่ละครั้งที่รีเฟรชจะเติมเดือนที่เป็นข้อมูลจริง",
      no_data_yet: "ยังไม่มีข้อมูล",
      trend_zero: "0 โพสต์ในไฟล์ที่เก็บมาในสัปดาห์นี้",
      trend_axis: "วาดตั้งแต่",
      trend_span_last: "ช่วง",
      trend_span_months: "เดือนล่าสุด",
      tab_posts: "โพสต์และแคมเปญ",
      tab_notes: "บันทึกข้อมูล",
      see_evidence: "ดูหลักฐาน",
      word_up: "ขึ้น",
      word_down: "ลง",
      word_flat: "เท่าเดิม",
      unverified: "[ยังไม่ยืนยัน]",
      filters_fixed: "ตัวเลขบนภาพรวมเป็นจำนวนที่เก็บไว้ของ 31 ต.ค.–30 พ.ย. 2026 ค.ศ. เทียบกับ 1–30 ต.ค. 2026 ค.ศ. ไม่ใช่การนับใหม่ถึง 1 ธ.ค. 2026 ตัวกรองไม่เปลี่ยนตัวเลขนี้",
      scores_follow: "คะแนนนี้ตามตัวกรอง ส่วนต่างเทียบช่วงก่อนใช้หน้าต่างที่ติดป้ายของแต่ละรายการ และตามแบรนด์ ช่องทาง ประเภท และสวิตช์พรีเซนเตอร์",
      actions_fixed: "รายการนี้เขียนไว้สำหรับช่วงที่เก็บทั้งก้อน คือ 31 ต.ค.–30 พ.ย. 2026 ค.ศ. ตัวกรองไม่เปลี่ยนรายการนี้",
      scale_shared: "สเกลเดียวกัน",
      scale_own: "สเกล 0–{n} เฉพาะกราฟนี้",
      collecting: "กำลังเก็บข้อมูล ตอนนี้มี {n} เดือน",
      legend_status: "เขียวและแดงหมายถึงดีขึ้นหรือแย่ลงเท่านั้น และต้องมีลูกศร เครื่องหมาย และคำกำกับเสมอ",
      band_short: "ดี เฝ้าระวัง และเสี่ยง เป็นช่วงคะแนนชั่วคราว ไม่ใช่เป้าหมายที่ตกลงกันแล้ว",
      later: "ขั้นถัดไป",
      role_qa: "ควบคุมคุณภาพ",
      role_care: "ดูแลลูกค้า",
      role_mkt: "การตลาด",
      role_brand: "แบรนด์",
      role_sales: "ฝ่ายขาย",
      v1_title: "ทิปโก้โพสต์มากสุด โคโค่แม็กเปิดตัวดังสุด",
      v1_find: "ทิปโก้โพสต์เฟซบุ๊ก {tipco} รายการในช่วงนี้ มาลีโพสต์ {malee} รายการ",
      v1_why: "การมีส่วนร่วมบนเฟซบุ๊กของโคโค่แม็กจากโพสต์ที่เก็บมาอยู่ที่ {coco} เทียบกับมาลี {maleeEng} นี่คืองานเปิดตัวแมกนีเซียมกับบิวกิ้น",
      v1_act: "สรุปให้ทีมเรื่องการเปิดตัว Cocomax Plus Magnesium และโปร 21 บาทที่ 7-Eleven",
      v2_title: "ควรเพิ่มที่เฟซบุ๊ก โพสต์ของมาลีลดลงครึ่งหนึ่งจากตุลาคม",
      v2_find: "โพสต์เฟซบุ๊กของมาลีอยู่ที่ {now} ลดจาก {prev} ในเดือนตุลาคม",
      v2_why: "ในช่วงเดียวกันทิปโก้โพสต์ {tipco} โคโค่แม็ก {coco} และอีฟ {ifn} มาลีเงียบสุดบนเฟซบุ๊ก",
      v2_act: "กำหนดความถี่ขั้นต่ำ เช่น โพสต์เฟซบุ๊ก 3 ครั้งต่อสัปดาห์ สำหรับเดือนธันวาคม",
      v3_title: "ควรเพิ่มเฟซบุ๊กก่อน ทิกท็อกของมาลีไม่มีโพสต์ในช่วงนี้",
      v3_find: "โพสต์ทิกท็อกของมาลีอยู่ที่ {tt} ทิปโก้โพสต์ทิกท็อก {tipcoTt} รายการ และเฟซบุ๊ก {tipcoFb} รายการ",
      v3_why: "ยอดดูทิกท็อกของทิปโก้อยู่ที่ {views} ยอดดูทิกท็อกของมาลีอยู่ที่ 0 โพสต์สาธารณะบน X ส่วนใหญ่เป็นการคุยของแฟน ไม่ใช่ช่องที่จะซื้อเพิ่ม",
      v3_act: "กำหนดความถี่เฟซบุ๊กของเดือนธันวาคมก่อน การกลับมาใช้ทิกท็อกเป็นขั้น 30 วันที่ร่างไว้แล้ว ไม่ใช่งบของสัปดาห์นี้",
      v4_find: "มาลีอยู่ที่ {score} จาก {prev} ในช่วงก่อน",
      v4_why: "คะแนนสูงสุดในมุมนี้คือ {name} ที่ {high}",
      v4_act: "ปิดเคสมาลีโคโค่สีเหมือนน้ำชา โดยถือเป็นตัวอย่างเดียว ไม่ใช่แนวโน้ม",
      more_charts: "กราฟคะแนนเพิ่มเติม",
      campaign_notes_title: "บันทึกแคมเปญจากไฟล์บรีฟ",
      derived_title: "ตัวเลขเปรียบเทียบบนภาพรวมมาจากไหน",
      derived_body: "จำนวนเฟซบุ๊ก ทิกท็อก และ X บนภาพรวมคือค่า activity_by_brand ที่เก็บไว้แล้วใน recommendations.json สำหรับช่วงปัจจุบัน (31 ต.ค.–30 พ.ย. 2026) และช่วงก่อน (1–30 ต.ค. 2026) แต่ละจำนวนตรงกับแถวโพสต์ใน data.json ของแบรนด์ ช่องทาง และช่วงนั้น และปุ่มตัวเลขเปิดรายการนั้น ศูนย์ที่เก็บไว้ใช้แหล่งของบัญชี การมีส่วนร่วมบนเฟซบุ๊กและยอดดูทิกท็อกเป็นค่า activity_by_brand ที่เก็บไว้ ไม่ได้บวกใหม่ ปุ่มของตัวเลขนั้นเปิดลิงก์หลักฐานที่บันทึกไว้กับข้อเสนอแนะนั้น คะแนนและส่วนต่างเทียบช่วงก่อนใช้สูตรเดียวกับหน้าเดิม วันที่แนะนำคือวันเก็บข้อมูลบวก 14 วัน ยอดดูที่เฟซบุ๊กแสดงเป็นหมื่นหรือแสนคงคำย่อนั้นในภาษาไทย ภาษาอังกฤษเขียนหมื่นเป็น ×10,000 และแสนเป็น ×100,000 เป็นตัวเลขบนหน้าจอเดิม ไม่ใช่การวัดใหม่ และไม่นำยอดดูนั้นไปบวก",
      partial_title: "ยอดเฟซบุ๊กเดือนตุลาคมที่เป็นขอบล่าง",
      partial_intro: "ไฟล์เดิมระบุว่าตัวเลขเฟซบุ๊กช่วงก่อนเหล่านี้เป็นขอบล่าง ตัวเลขด้านบนไม่ได้ถูกเปลี่ยน",
      units_title: "หน่วยบนหน้าจอ",
      qa_title: "การตรวจ ช่วงคะแนน และวิธีอ่านตัวเลขเปรียบเทียบ",
      attention_title: "ต้องดูตอนนี้",
      see_all_alerts: "ดูการแจ้งเตือนทั้งหมด",
      alerts_count: "{n} การแจ้งเตือน แสดงเป็นการ์ด {c} ใบ",
      explorer_title: "สำรวจเนื้อหาของคู่แข่ง",
      explorer_hint: "โพสต์มีตั้งแต่ช่วงเดือนตุลาคมจนถึง 1 ธ.ค. 2026 นี่คือเค้าโครง ไม่ใช่แนวโน้ม",
      explorer_themes: "ธีมแยกตามช่องทาง",
      explorer_box: "ค้นธีม",
      explorer_placeholder: "พิมพ์ธีมเป็นภาษาไทยหรืออังกฤษ",
      explorer_empty: "ไม่มีโพสต์ที่ตรงกันในข้อมูลที่เก็บมา",
      explorer_common: "โพสต์เหล่านี้มีอะไรเหมือนกัน",
      explorer_ideas: "แนวคิดเนื้อหาสำหรับมาลี",
      explorer_hypothesis: "ข้อเสนอจากโพสต์ {n} รายการใน 2 เดือนที่เก็บมา เป็นสมมติฐาน ไม่ใช่ข้อพิสูจน์",
      explorer_none_theme: "ไม่มีกฎธีมที่ใกล้กับคำค้นนี้ จึงไม่มีแนวคิดให้แสดง",
      explorer_unclass: "โพสต์ {n} รายการไม่ตรงกฎธีมใด",
      explorer_zero_theme: "กฎการตอบเรื่องร้องเรียนตรงกับ 0 โพสต์ จึงไม่มีแนวคิดที่ยึดจากโพสต์",
      explorer_filters: "ตัวกรองแบรนด์ ช่องทาง และประเภทมีผล ช่วงของเนื้อหามีผล กำหนดเอง หรือทุกวันที่ในตัวกรอง เข้าถึงทั้งสองช่วงที่เก็บไว้",
      range_7: "7 วันล่าสุด",
      range_30: "30 วันล่าสุด",
      range_window: "ช่วงที่เก็บนี้ (31 ต.ค.–1 ธ.ค.)",
      range_custom: "กำหนดเอง",
      range_note: "7 วันล่าสุดและ 30 วันล่าสุด นับถอยจากวันเก็บข้อมูล 1 ธ.ค. 2026 ค.ศ.",
      unlabelled_note: "คอมเมนต์เฟซบุ๊ก {n} รายการยังไม่ได้ติดป้าย ไม่ถูกนับเป็นกลางๆ",
      feed_list: "โพสต์ในช่วงนี้",
      open_panel: "รายละเอียด",
      median_low: "โพสต์ไม่พอสำหรับค่ามัธยฐาน (n={n})",
      median_line: "{x} เท่าของค่ามัธยฐาน{metric}ของแบรนด์นี้บน{platform}ในช่วงที่เลือก (n={n})",
      rank_line: "อันดับ {n} จาก {all} บน{platform}ตามสูตรการมีส่วนร่วม",
      comment_sent: "ความรู้สึกของคอมเมนต์",
      not_post_based: "ตัวเลขนี้ไม่ใช่รายการโพสต์",
      malee_low: "มาลีโพสต์ {n} โพสต์ในช่วงนี้ ดังนั้นเลขศูนย์ส่วนใหญ่สะท้อนว่าโพสต์น้อย",
      bxp_title: "แบรนด์และช่องทาง",
      fol: "ผู้ติดตาม",
      likes_h: "ถูกใจ/ปฏิกิริยา",
      views_h: "ยอดดู",
      avg_h: "เฉลี่ย",
      total_h: "รวม",
      avg_note: "ค่าเฉลี่ยคือ (ถูกใจ + ปฏิกิริยา + คอมเมนต์ + แชร์) หารด้วยจำนวนโพสต์ ตัวเลขที่ไม่มีไม่ถูกนับเป็นศูนย์ นี่ไม่ใช่สูตรจัดอันดับ",
      followers_note: "ผู้ติดตามเป็นภาพ ณ วันที่เก็บ ไม่เปลี่ยนตามช่วงวันที่",
      download: "ดาวน์โหลด CSV",
      listed_n: "{n} โพสต์",
      show_list: "ดูรายการ",
      filter_date: "วันที่",
      filter_brand: "แบรนด์",
      filter_platform: "ช่องทาง",
      filter_7: "7 วัน",
      filter_30: "30 วัน",
      filter_all: "ทั้งหมด",
      not_collected: "ยังไม่ได้เก็บ",
      sort_label: "เรียง",
      sort_new: "ใหม่สุด",
      sort_views: "ยอดดูมากสุด",
      sort_likes: "ถูกใจมากสุด",
      sort_eng: "อันดับการมีส่วนร่วม",
      more_bi: "More · เพิ่ม",
      less_bi: "Less · ย่อ",
      no_image: "Image not collected · ไม่มีรูป",
      analysis_bi: "Analysis · วิเคราะห์",
      why_worked: "ทำไมถึงได้ผล",
      key_learning: "บทเรียนหลัก",
      rec_malee: "ข้อเสนอสำหรับมาลี",
      ai_unverified: "[ยังไม่ยืนยัน] เขียนโดย AI",
      ours: "ของเรา",
      top_strip: "โพสต์เด่น",
      views_partial: "เฉพาะติ๊กต็อก · ยอดดูเฟซบุ๊กไม่ได้เก็บ",
      score_chips_note: "คะแนนใช้ช่วง 31 ต.ค.–30 พ.ย. 2026 ส่วนชิปวันที่ของเนื้อหาไม่เปลี่ยนคะแนน",
      score_read: "วิธีอ่านคะแนนเหล่านี้",
      thumbs_note: "รูปขนาดย่อคือสำเนาภาพโพสต์สาธารณะที่ CI เก็บเมื่อ 2 ธ.ค. 2026 บทวิเคราะห์เขียนโดย AI และ [ยังไม่ยืนยัน]",
      why_legal: "ทำไมต้องผ่านกฎหมาย? กฎของ อย. จำกัดคำกล่าวอ้างด้านสุขภาพและสารอาหารบนอาหารและเครื่องดื่ม ดังนั้นให้ฝ่ายกฎหมายตรวจถ้อยคำก่อนนำไปใช้",
      bxp_scroll_hint: "เลื่อนไปด้านข้างเพื่อดูส่วนที่เหลือของตาราง",
      edit_filters: "แก้ตัวกรอง",
      date_posts_only: "คะแนนและการแจ้งเตือนใช้ช่วง 31 ต.ค.–30 พ.ย. 2026 ชิปวันที่เปลี่ยนเฉพาะโพสต์",
      back: "กลับ",
      back_table: "กลับไปที่ตาราง",
      show_full_table: "ดูตารางทั้งหมด",
      theme_pick: "ธีม",
      theme_hint: "เลือกธีมได้มากกว่าหนึ่ง ตอนนี้ยังไม่ได้เลือก",
      theme_none: "เลือกธีมเพื่อดูจำนวนและตัวอย่าง",
      show_all_n: "ดูโพสต์ทั้งหมด {n} รายการ",
      gap_themes: "ธีมที่ยังว่าง",
      score_tiktok_only: "คะแนนติดป้ายไว้บนโพสต์เฟซบุ๊กเท่านั้น ยังไม่มีคะแนนติ๊กต็อก",
      window_caption: "ช่วง: {w}",
      counts_differ: "จำนวนต่างกันเล็กน้อยระหว่างส่วน เพราะแต่ละส่วนใช้ช่วงวันที่ของตัวเอง",
      more_detail: "รายละเอียดเพิ่ม",
      notes_rules: "คำในธีมถูกจับคู่อย่างไร",
      attention_top: "{n} อันดับแรกจาก {all} รายการ",
      labels_new_note: "คอมเมนต์เฟซบุ๊ก 137 รายการถูกติดป้ายเมื่อ 1 ธ.ค. 2026 คือ 91 รายการตามกฎคำสำคัญ และ 46 รายการตามการตัดสินของ AI ความเห็นสั้นที่ยังไม่ชัดถูกตั้งเป็นกลางๆ เหมือนวิธีเดิม ยังไม่ได้ให้ Checky ตรวจ ป้ายเหล่านี้ถูกนับเมื่อวันที่ของโพสต์ต้นทางอยู่ในมุมมอง [ยังไม่ยืนยัน]",
      window_truth: "ช่วงของเนื้อหานับจาก 1 ธ.ค. 2026 ส่วนต่างของคะแนนยังเป็นช่วงที่ติดป้ายแล้วเทียบกับ 1–30 ต.ค. 2026 คอมเมนต์ที่ยังไม่มีป้ายไม่อยู่ในคะแนน ยอดโพสต์บนภาพรวมเป็นตัวเลขที่เก็บไว้ของ 31 ต.ค.–30 พ.ย. ไม่ใช่การนับใหม่ถึง 1 ธ.ค.",
      focus_title: "แต่ละแบรนด์โพสต์อะไร",
      focus_zero: "0 โพสต์ในช่วงนี้",
      focus_partial: "0 ไม่ใช่ศูนย์ที่วัดได้ การดึงเฟซบุ๊กอาจข้ามโพสต์",
      focus_change_note: "จำนวนโพสต์ของคู่แข่งที่เปลี่ยนไปไม่ใช่ดีขึ้นหรือแย่ลง มีสีเฉพาะการเปลี่ยนของมาลี",
      focus_vs: "เทียบ {n} วันก่อนหน้า",
      focus_themes: "ธีม",
      gap_title: "ธีมของคู่แข่งและมาลี",
      gap_vs: "คู่แข่งเทียบมาลี",
      gap_marker: "ช่องว่าง: คู่แข่ง {n} จาก 4 โพสต์ธีมนี้ มาลี 0",
      gap_only: "มีเฉพาะมาลี",
      gap_banner: "ข้อมูลไม่พอจะชี้ช่องว่าง (n={n} โพสต์จากคู่แข่ง)",
      gap_rule: "จะชี้ช่องว่างเมื่อคู่แข่งอย่างน้อย 3 จาก 4 มีโพสต์ในธีมนั้นตั้งแต่ 2 โพสต์และมาลีมี 0 และเฉพาะเมื่อคู่แข่งอย่างน้อย 3 รายมีโพสต์ในช่วงนั้นตั้งแต่ 5 โพสต์ มิฉะนั้นตัวเลขยังอยู่ แต่ไม่ใส่เครื่องหมาย ธีมเป็นกลุ่มจากคำสำคัญ",
      format_table: "รูปแบบ",
      thin: "ข้อมูลไม่พอ (n={n})",
      praise_title: "คำชมและเรื่องร้องเรียน",
      praise_window: "รายการที่ติดป้ายแล้วในช่วงปัจจุบัน ไม่ถูกตัดตามช่วงด้านบน วันที่ของคอมเมนต์คือวันที่ของโพสต์ต้นทาง คอมเมนต์ที่ยังไม่ได้ติดป้ายไม่อยู่ในตารางนี้",
      neu: "กลางๆ",
      praise_pos: "เชิงบวก",
      praise_neg: "เชิงลบ",
      praise_presenter: "เฉพาะพรีเซนเตอร์",
      praise_people: "คนชม",
      praise_complain: "คนร้องเรียนเรื่อง",
      praise_other: "อื่นๆ / ไม่มีหัวข้อในรายการ",
      praise_rule: "หัวข้อซ้อนกันได้ ดังนั้นแถวหัวข้ออาจรวมกันมากกว่ายอดรวม อื่นๆ คือรายการที่ไม่มีหัวข้อในรายการ",
      topic_taste: "รสชาติ",
      topic_availability: "การมีสินค้า",
      topic_price: "ราคา",
      topic_packaging: "บรรจุภัณฑ์",
      topic_health: "สุขภาพ",
      topic_promo: "โปรโมชั่น",
      caption_limit: "แคปชันเฟซบุ๊กถูกเก็บไว้ 200 ตัวอักษร ดังนั้นคำสำคัญของธีมที่อยู่หลังนั้นจะไม่ถูกจับ",
      showing_n: "แสดง {n} จาก {all}",
      explorer_keyword: "ชื่อธีมเป็นกลุ่มจากคำสำคัญ",
      theme_product_flavour: "โชว์รสชาติ",
      theme_product_taste: "คำอวดรส",
      theme_product_health: "คำอวดสุขภาพ",
      theme_product_occasion: "จังหวะดื่ม",
      theme_product_pack: "แพ็กหรือขนาด",
      theme_product_general: "สินค้า (ทั่วไป)",
      product_general_rule: "ใช้เมื่อแคปชันตรงคำสินค้ากว้างๆ เหล่านี้ และไม่ตรงกฎรสชาติ สุขภาพ จังหวะดื่ม หรือแพ็ก",
      theme_promo: "โปรโมชั่น",
      theme_new_product: "สินค้าใหม่",
      theme_recipe: "สูตรหรือวิธีดื่ม",
      theme_presenter: "คนดังหรือพรีเซนเตอร์",
      theme_where_to_buy: "หาซื้อได้",
      theme_seasonal: "ตามเทศกาล",
      theme_complaint_response: "การตอบเรื่องร้องเรียน",
      theme_rank: "ผลรวมการมีส่วนร่วม",
      theme_with_figure: "โพสต์ที่มีตัวเลขการมีส่วนร่วม",
      theme_left_out: "โพสต์ที่ไม่มีตัวเลขถูกนับ และไม่ถูกใส่ในผลรวม",
      format_missing: "ไม่ได้บันทึกรูปแบบ",
      posts_word: "โพสต์",
      views_word: "ยอดดู",
      now_word: "ตอนนี้",
      in_october: "ในเดือนตุลาคม",
      score_axis: "คะแนน"
    }
  };

  const MONTHS = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    th: ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."]
  };

  const state = {
    lang: "en",
    brands: new Set(),
    channel: "all",
    from: "",
    to: "",
    types: new Set(),
    presenter: true,
    praise: true,
    priceProduct: "all",
    priceCategory: "all",
    priceMin: "",
    priceMax: "",
    data: null,
    charts: [],
    tab: "overview",
    focus: null,
    lastPosts: [],
    scoreMode: "with",
    feedWindow: "current",
    feedBrand: "all",
    feedPlat: "all",
    feedPublic: false,
    mentionQuery: "",
    mentionSort: "newest",
    keyword: "",
    sentFocus: "",
    openCaps: {},
    trendChannel: "all",
    trendSpan: "recent",
    trendNumbers: false,
    monthSpan: "six",
    monthChannel: "all",
    alertAll: false,
    trendCharts: [],
    overviewCharts: [],
    themeQuery: "",
    themeOn: [],
    presenterTag: false,
    scoreMonth: "all",
    heatKey: "",
    contentRange: "30",
    feedSort: "new",
    analysisId: "",
    insights: {},
    openPost: "",
    drill: null,
    bxpSort: "",
    bxpGroup: "facebook",
    thumbs: {},
    filtersOpen: false,
    drillPosts: null,
    drillOverview: null,
    backNav: null
  };
  /* Gap markers. Change the numbers here only.
     samplePosts: a rival counts toward the sample at this many owned posts in the range.
     sampleRivals: markers stay off until this many rivals clear samplePosts.
     themePosts: a rival "posts this theme" at this many posts in it.
     themeRivals: this many of the four rivals must clear themePosts, with Malee at 0. */
  var GAP = { samplePosts: 5, sampleRivals: 3, themePosts: 2, themeRivals: 3 };
  var PRAISE_TOPICS = [
    ["taste", "topic_taste"],
    ["availability", "topic_availability"],
    ["price", "topic_price"],
    ["packaging", "topic_packaging"],
    ["health", "topic_health"],
    ["promo/giveaway", "topic_promo"]
  ];

  const BRAND_COLORS = {
    malee: "#0072B2",
    cocomax: "#E69F00",
    if: "#7B4FA3",
    unif: "#56B4E9",
    tipco: "#CC79A7"
  };
  const ROLE_KEY = {
    "QA": "role_qa",
    "Customer Care": "role_care",
    "Marketing": "role_mkt",
    "Brand": "role_brand",
    "Sales": "role_sales"
  };
  const ACTION_TITLES = {
    "brand-share-of-voice": {
      en: "Set a minimum Facebook cadence for December",
      th: "กำหนดความถี่โพสต์เฟซบุ๊กขั้นต่ำสำหรับเดือนธันวาคม"
    },
    "brand-competitor-functional": {
      en: "Brief the team on Cocomax Plus Magnesium",
      th: "สรุปให้ทีมเรื่อง Cocomax Plus Magnesium"
    },
    "marketing-presenter-dependence": {
      en: "Add product hooks to presenter posts",
      th: "ใส่จุดขายของสินค้าในโพสต์พรีเซนเตอร์"
    }
  };
  const LINE_TH = {
    "Customer Care: confirm the inbox case, get lot code and photo, reply publicly when resolved": "ดูแลลูกค้า: ยืนยันเคสในอินบ็อกซ์ ขอรหัสล็อตและรูป แล้วตอบกลับสาธารณะเมื่อเคลียร์แล้ว",
    "QA: check retained samples of that lot for colour change (e.g. browning)": "ควบคุมคุณภาพ: ตรวจตัวอย่างที่เก็บไว้ของล็อตนั้นว่าสีเปลี่ยนหรือไม่ (เช่น สีคล้ำขึ้น)",
    "Marketing: set a minimum cadence (e.g. 3 FB posts/week) for December": "การตลาด: กำหนดความถี่ขั้นต่ำ (เช่น โพสต์เฟซบุ๊ก 3 ครั้งต่อสัปดาห์) สำหรับเดือนธันวาคม",
    "Brand: brief the team on the Cocomax Plus Magnesium launch and price (21 baht promo at 7-Eleven)": "แบรนด์: สรุปให้ทีมเรื่องการเปิดตัว Cocomax Plus Magnesium และราคา (โปร 21 บาทที่ 7-Eleven)",
    "Customer Care: answer the open bundle-content question": "ดูแลลูกค้า: ตอบคำถามที่ยังค้างอยู่เรื่องของที่อยู่ในชุด",
    "Marketing: add product-taste hooks (taste, freshness, price) to presenter posts": "การตลาด: ใส่จุดที่เกี่ยวกับตัวสินค้า (รสชาติ ความสด ราคา) ในโพสต์พรีเซนเตอร์",
    "QA + Customer Care: write a short public answer on why natural coconut water can change colour (only if QA confirms it is not a defect)": "ควบคุมคุณภาพและดูแลลูกค้า: เขียนคำตอบสาธารณะสั้นๆ ว่าทำไมน้ำมะพร้าวธรรมชาติอาจเปลี่ยนสี (เฉพาะเมื่อควบคุมคุณภาพยืนยันว่าไม่ใช่ของเสีย)",
    "Marketing: restart TikTok @malee_onlinestore with Chen Zhe Yuan / Malee Coco content reused from FB": "การตลาด: กลับมาโพสต์ TikTok @malee_onlinestore ด้วยเนื้อหาเฉินเจ๋อหย่วนหรือมาลีโคโค่ที่ยกจากเฟซบุ๊ก",
    "QA: list which nutrition/function claims Malee Coco can legally make from current specs": "ควบคุมคุณภาพ: ลิสต์ว่ามาลีโคโค่กล่าวเคลมด้านโภชนาการหรือฟังก์ชันใดได้ตามสเปกปัจจุบัน",
    "Sales: state bundle contents clearly; add a waitlist/second round for sold-out merch": "ฝ่ายขาย: ระบุของในชุดให้ชัด และเพิ่มรายชื่อรอหรือรอบสองสำหรับของที่หมด",
    "Marketing: run one product-led post per week and compare engagement": "การตลาด: โพสต์ที่นำด้วยตัวสินค้าสัปดาห์ละครั้ง แล้วเทียบการมีส่วนร่วม",
    "QA: track colour/quality comments monthly from this dashboard; target zero unanswered quality comments": "ควบคุมคุณภาพ: ติดตามคอมเมนต์เรื่องสีและคุณภาพทุกเดือนจากแดชบอร์ดนี้ เป้าหมายคือไม่มีคอมเมนต์คุณภาพที่ยังไม่ตอบ",
    "Brand: decide whether to revive or retire X @malee_thailand (178 followers, idle since 2022)": "แบรนด์: ตัดสินใจว่าจะกลับมาใช้หรือปิด X @malee_thailand (ผู้ติดตาม 178 บัญชีว่างตั้งแต่ปี 2022)",
    "Brand: decide on a functional angle or a clear \"100% natural\" counter-message": "แบรนด์: ตัดสินใจว่าจะใช้มุมฟังก์ชัน หรือใช้ข้อความโต้ที่ชัดว่าเป็นธรรมชาติ 100%",
    "Sales + Marketing: size merch runs from pre-order data": "ฝ่ายขายและการตลาด: กำหนดจำนวนของพรีเมียมจากข้อมูลพรีออเดอร์",
    "Brand: review presenter ROI against product-mention share": "แบรนด์: ทบทวนความคุ้มของพรีเซนเตอร์เทียบกับสัดส่วนการพูดถึงตัวสินค้า",
    "Quality comments answered within 24 h (target 100%); repeat colour complaints next 30 days (target 0)": "คอมเมนต์คุณภาพที่ตอบภายใน 24 ชั่วโมง (เป้าหมาย 100%) และคอมเมนต์เรื่องสีที่เกิดซ้ำใน 30 วันถัดไป (เป้าหมาย 0)",
    "Malee FB posts/week >=3; Malee X mentions per 30 days back above October level (29); TikTok posts in window >0": "โพสต์เฟซบุ๊กของมาลีต่อสัปดาห์ไม่ต่ำกว่า 3, การพูดถึงบน X ต่อ 30 วันกลับไปเหนือระดับตุลาคม (29), และมีโพสต์ TikTok ในช่วงมากกว่า 0",
    "Decision memo by end of Q1; Malee organic positive share holds or rises vs Cocomax": "บันทึกการตัดสินใจภายในสิ้นไตรมาสที่ 1 และสัดส่วนเชิงบวกแบบออร์แกนิกของมาลีทรงตัวหรือสูงขึ้นเมื่อเทียบกับโคโค่แม็ก",
    "Negative fulfilment comments per campaign (target 0); sell-through and waitlist size": "คอมเมนต์เชิงลบเรื่องการจัดส่งต่อแคมเปญ (เป้าหมาย 0) พร้อมยอดขายและขนาดรายชื่อรอ",
    "Share of Malee positive items with a product topic (taste/price/quality) up month on month": "สัดส่วนรายการเชิงบวกของมาลีที่มีหัวข้อสินค้า (รสชาติ ราคา คุณภาพ) สูงขึ้นเมื่อเทียบเดือนก่อน"
  };

  const MEASUREMENT = /(?<![A-Za-z0-9])\d+(?![A-Za-z0-9-])/;

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }
  function postsWord(n) {
    if (state.lang === "en" && Number(n) === 1) return "post";
    return t("posts_word");
  }
  function itemsWord(n) {
    if (state.lang === "en" && Number(n) === 1) return "item";
    return t("items_word");
  }
  function listedPhrase(n) {
    if (state.lang === "en" && Number(n) === 1) return "1 post";
    return t("listed_n").replace("{n}", String(n));
  }
  function showAllPhrase(n) {
    if (state.lang === "en" && Number(n) === 1) return "Show all 1 post";
    return t("show_all_n").replace("{n}", String(n));
  }
  function pinOffset() {
    var narrow = window.matchMedia && window.matchMedia("(max-width: 800px)").matches;
    var el = document.querySelector(narrow ? ".bar-pin" : ".site-bar");
    var h = el ? el.offsetHeight : 0;
    document.documentElement.style.setProperty("--pin", (h + 12) + "px");
    return h;
  }
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function enc(value) {
    return encodeURIComponent(JSON.stringify(value));
  }
  function hasMeasurement(text) {
    return MEASUREMENT.test(String(text || ""));
  }
  function goodSource(source) {
    return source && String(source.url || "").startsWith("http") && source.collected_at && source.method;
  }
  function nodata() {
    return '<span class="nodata">' + esc(t("no_data")) + "</span>";
  }
  function fmtDate(iso) {
    if (!iso) return "";
    const parts = String(iso).slice(0, 10).split("-");
    if (parts.length !== 3 || parts.some(function (part) { return !/^\d+$/.test(part); })) return "";
    const month = MONTHS[state.lang][Number(parts[1]) - 1];
    if (!month) return "";
    const era = state.lang === "th" ? " ค.ศ." : " CE";
    return Number(parts[2]) + " " + month + " " + parts[0] + era;
  }
  function fmtShort(iso) {
    var parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3 || parts.some(function (part) { return !/^\d+$/.test(part); })) return "";
    return parts[2].padStart(2, "0") + "/" + parts[1] + "/" + parts[0].slice(2);
  }
  function whenShort(iso) {
    var label = fmtShort(iso);
    if (!label) return nodata();
    return '<time class="when" datetime="' + esc(String(iso).slice(0, 10)) + '">' + esc(label) + "</time>";
  }
  function localizeUnits(display) {
    const text = String(display ?? "").trim();
    const match = text.match(/^(-?\d+(?:\.\d+)?)\s*(หมื่น|แสน)$/);
    if (!match || state.lang === "th") return text;
    const unit = match[2] === "แสน" ? 100000 : 10000;
    const negative = match[1].charAt(0) === "-";
    const digits = match[1].replace("-", "").split(".");
    const whole = digits[0];
    const frac = digits[1] || "";
    const zeros = String(unit).length - 1 - frac.length;
    if (zeros < 0) return text;
    const raw = whole + frac + "0".repeat(zeros);
    const grouped = raw.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (negative ? "-" : "") + grouped;
  }
  function when(iso) {
    const label = fmtDate(iso);
    if (!label) return nodata();
    return '<time class="when" datetime="' + esc(String(iso).slice(0, 10)) + '">' + esc(label) + "</time>";
  }
  function metric(entry, extraClass) {
    if (!entry || !Array.isArray(entry.sources) || !entry.sources.length || !entry.sources.every(goodSource)) {
      return nodata();
    }
    if (String(entry.display ?? "").trim() === "") return nodata();
    return '<button type="button" class="ev metric ' + (extraClass || "") + '" data-evidence="' + enc(entry.sources) + '">' + esc(localizeUnits(entry.display)) + "</button>";
  }
  function sourcesLink(sources) {
    var good = (sources || []).filter(goodSource);
    if (!good.length) return "";
    return '<button type="button" class="src-link ev" data-evidence="' + enc(good) + '">' + esc(t("sources_n").replace("{n}", String(good.length))) + "</button>";
  }
  function nMetric(rows) {
    const counted = countMetric(rows, function (item) { return labelSources(item)[0]; });
    return '<span class="pair"><span class="k">n</span> ' + metric(counted, "sentiment-n") + "</span>";
  }
  function sourcedText(text, sources) {
    if (!text) return "";
    if (!hasMeasurement(text)) return esc(text);
    if (!sources || !sources.length || !sources.every(goodSource)) return nodata();
    return '<span class="ev" data-evidence="' + enc(sources) + '">' + esc(text) + "</span>";
  }
  function countMetric(rows, sourceFor) {
    if (!rows.length) return null;
    const sources = rows.map(sourceFor);
    if (!sources.every(goodSource)) return null;
    return { display: String(rows.length), sources: sources };
  }
  function sumMetric(rows, pick) {
    const sources = [];
    let total = 0;
    rows.forEach(function (row) {
      const entry = pick(row);
      if (!entry || !entry.summable || !entry.sources || !entry.sources.every(goodSource)) return;
      total += Number(entry.display);
      entry.sources.forEach(function (source) { sources.push(source); });
    });
    if (!sources.length) return null;
    return { display: String(total), sources: sources };
  }
  function itemSources(item) {
    if (!goodSource(item)) return [];
    return [{ url: item.url, collected_at: item.collected_at, method: item.method, label: String(item.title || "").slice(0, 80) }];
  }
  function quote(text, sources) {
    if (!text) return "";
    if (!sources || !sources.length || !sources.every(goodSource)) {
      if (hasMeasurement(text)) return "";
      return '<p class="plain">' + esc(text) + "</p>";
    }
    return '<a class="ev quote" data-evidence="' + enc(sources) + '" href="' + esc(sources[0].url) + '" target="_blank" rel="noopener">' + esc(text) + "</a>";
  }
  function brandName(id) {
    const brand = (state.data.brands || []).find(function (row) { return row.id === id; });
    return brand ? brand.name : id;
  }
  function channelName(id) {
    const channel = (state.data.channels || []).find(function (row) { return row.id === id; });
    if (!channel) return String(id || "").replace(/_/g, " ");
    return state.lang === "th" ? channel.label_th : channel.label_en;
  }
  function typeName(id) {
    const row = (state.data.types || []).find(function (entry) { return entry.id === id; });
    if (!row) return id;
    return state.lang === "th" ? row.th : row.en;
  }
  function statusLabel(status) {
    const map = {
      complete: "status_complete",
      partial: "status_partial",
      no_data: "no_data",
      on_hold: "status_hold",
      parked: "status_parked",
      active: "status_active"
    };
    return t(map[status] || "no_data");
  }
  function selectedBrands() {
    return state.data.brands.filter(function (brand) { return state.brands.has(brand.id); });
  }
  function inDates(date) {
    if (!date) return !(state.from || state.to);
    if (state.from && date < state.from) return false;
    if (state.to && date > state.to) return false;
    return true;
  }
  function itemVisible(item) {
    if (!state.brands.has(item.brand)) return false;
    if (state.channel !== "all" && item.channel !== state.channel) return false;
    if (!inDates(item.date)) return false;
    if (!state.types.has(item.type)) return false;
    if (!state.presenter && (item.type === "fan" || item.presenter)) return false;
    if (!state.praise && (item.presenter_only || (item.label && item.label.presenter_only))) return false;
    return true;
  }
  function snapVisible(row) {
    if (row.brand && !state.brands.has(row.brand)) return false;
    if (state.channel !== "all" && row.channel !== state.channel) return false;
    return true;
  }

  function paintStatic() {
    document.documentElement.lang = state.lang === "th" ? "th" : "en";
    document.body.dataset.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-en]").forEach(function (el) {
      el.textContent = el.getAttribute(state.lang === "th" ? "data-th" : "data-en");
    });
    document.getElementById("lang-en").setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    document.getElementById("lang-th").setAttribute("aria-pressed", state.lang === "th" ? "true" : "false");
  }

  function buildFilters() {
    if (!document.getElementById("filters")) return;
    const data = state.data;
    const brands = data.brands.map(function (brand) {
      const checked = state.brands.has(brand.id) ? " checked" : "";
      return '<label class="chk"><input type="checkbox" name="brand" value="' + esc(brand.id) + '"' + checked + "> <span>" + esc(brand.name) + "</span></label>";
    }).join("");
    const channelOptions = ['<option value="all">' + esc(t("all")) + "</option>"].concat(data.channels.map(function (channel) {
      const selected = state.channel === channel.id ? " selected" : "";
      const label = state.lang === "th" ? channel.label_th : channel.label_en;
      return '<option value="' + esc(channel.id) + '"' + selected + ">" + esc(label) + "</option>";
    })).join("");
    const types = data.types.map(function (entry) {
      const checked = state.types.has(entry.id) ? " checked" : "";
      const label = state.lang === "th" ? entry.th : entry.en;
      return '<label class="chk"><input type="checkbox" name="type" value="' + esc(entry.id) + '"' + checked + "> <span>" + esc(label) + "</span></label>";
    }).join("");
    document.getElementById("filters").innerHTML =
      '<div class="fblock"><span class="k">' + esc(t("brands")) + '</span><div class="checks">' + brands + "</div></div>" +
      '<label class="fblock"><span class="k">' + esc(t("channel")) + '</span><select id="channel">' + channelOptions + "</select></label>" +
      '<label class="fblock"><span class="k">' + esc(t("from")) + '</span><input id="from" type="date" value="' + esc(state.from) + '"></label>' +
      '<label class="fblock"><span class="k">' + esc(t("to")) + '</span><input id="to" type="date" value="' + esc(state.to) + '"></label>' +
      '<div class="fblock"><span class="k">' + esc(t("type")) + '</span><div class="checks">' + types + "</div></div>" +
      '<label class="chk"><input id="presenter" type="checkbox"' + (state.presenter ? " checked" : "") + "> <span>" + esc(t("presenter_on")) + "</span></label>" +
      '<label class="chk"><input id="praise" type="checkbox"' + (state.praise ? " checked" : "") + "> <span>" + esc(t("praise_on")) + "</span></label>" +
      '<button type="button" class="ghost" id="all-dates">' + esc(t("all_dates")) + "</button>" +
      '<button type="button" class="ghost" id="reset">' + esc(t("reset")) + "</button>";
  }

  function readFilters() {
    state.brands = new Set([].map.call(document.querySelectorAll('input[name="brand"]'), function (input) {
      return input.checked ? input.value : "";
    }).filter(Boolean));
    state.types = new Set([].map.call(document.querySelectorAll('input[name="type"]'), function (input) {
      return input.checked ? input.value : "";
    }).filter(Boolean));
    state.channel = document.getElementById("channel").value;
    state.from = document.getElementById("from").value;
    state.to = document.getElementById("to").value;
    state.presenter = document.getElementById("presenter").checked;
    state.praise = document.getElementById("praise").checked;
  }

  function applyDefaults() {
    const defaults = state.data.meta.defaults || {};
    state.from = defaults.date_from || "";
    state.to = defaults.date_to || "";
    state.presenter = defaults.include_presenter !== false;
    state.praise = defaults.include_praise !== false;
    state.brands = new Set(state.data.brands.map(function (brand) { return brand.id; }));
    state.types = new Set(state.data.types.map(function (entry) { return entry.id; }));
    if (defaults.include_fan === false) state.types.delete("fan");
    state.channel = "all";
    state.priceProduct = "all";
    state.priceCategory = "all";
    state.priceMin = "";
    state.priceMax = "";
  }

  function setAllDates() {
    const dates = state.data.items.map(function (item) { return item.date; }).filter(Boolean).sort();
    state.from = dates[0] || "";
    state.to = (state.data.meta.collected_date || dates[dates.length - 1] || "").slice(0, 10);
    state.contentRange = "all";
  }

  function badge(item) {
    if (!state.data.meta.pilot_mode || !item.label) return "";
    const status = item.label.checky_status || "pending";
    const key = status === "agree" ? "checked" : status === "disagree" ? "needs_review" : status === "cant_open" ? "cant_open" : "pending";
    const bits = [];
    if (item.label.checky_batch) bits.push("Batch " + item.label.checky_batch);
    if (item.label.checky_verdict) bits.push("Checky " + item.label.checky_verdict);
    if (item.label.ci_resolution) bits.push(item.label.ci_resolution);
    if (item.label.checky_note) bits.push(item.label.checky_note);
    const collected = item.label.checky_checked_at || item.label.labeled_at;
    const source = {
      url: item.url,
      collected_at: collected,
      method: "labels.checky_status, joined to checky_results_all.csv on item_url + brand",
      label: bits.join(" · ")
    };
    if (!goodSource(source)) {
      return '<span class="pilot badge badge-' + esc(status) + '" data-pilot="1">' + esc(t(key)) + "</span>";
    }
    return '<button type="button" class="pilot ev badge badge-' + esc(status) + '" data-pilot="1" data-evidence="' + enc([source]) + '">' + esc(t(key)) + "</button>";
  }
  function praiseBadge(item) {
    const flagged = item.presenter_only || (item.label && item.label.presenter_only);
    if (!flagged) return "";
    return '<span class="pill presenter-tag">' + esc(t("presenter_tag")) + "</span>";
  }

  function feedbackButton(item) {
    if (!state.data.meta.pilot_mode || !state.data.meta.feedback_url || !item.url) return "";
    return '<button type="button" class="ghost pilot feedback" data-pilot="1" data-item-url="' + esc(item.url) + '" data-brand="' + esc(item.brand) + '" data-channel="' + esc(item.channel) + '">' + esc(t("is_this_right")) + "</button>";
  }

  function moverItems(rows) {
    return (rows || []).map(function (item) {
      var quote = (item.label && item.label.evidence_quote) || item.title || "";
      var src = labelSources(item) || [];
      return {
        date: item.date || "",
        channel: item.channel || "",
        brand: item.brand || "",
        quote: String(quote).slice(0, 500),
        sentiment: (item.label && item.label.sentiment) || "",
        url: item.url || "",
        sources: src.map(function (source) {
          return { url: source.url || "", collected_at: source.collected_at || "", method: source.method || "", label: source.label || "" };
        })
      };
    });
  }
  function labelSources(item) {
    if (!item.label || !item.url || !item.label.labeled_at || !item.label.method) return itemSources(item);
    return [{ url: item.url, collected_at: item.label.labeled_at, method: item.label.method, label: item.label.sentiment || "" }];
  }

  function postCard(item) {
    const bits = [];
    const fields = item.channel === "x"
      ? [["likes", "likes"], ["reposts", "reposts"], ["replies", "replies"], ["quotes", "quotes"], ["impressions", "impressions"]]
      : item.channel === "tiktok"
      ? [["views", "views"], ["likes", "likes"], ["comments", "comments"], ["shares", "shares"]]
      : [["reactions", "reactions"], ["comments", "comments"], ["shares", "shares"]];
    if (item.kind === "post" && item.channel !== "pantip" && item.channel !== "news") {
      fields.forEach(function (pair) {
        const entry = item.metrics ? item.metrics[pair[0]] : null;
        bits.push('<span class="pair"><span class="k">' + esc(t(pair[1])) + "</span> " + (entry ? metric(entry) : nodata()) + "</span>");
      });
    }
    return '<article class="post">' +
      '<div class="post-top"><strong>' + esc(brandName(item.brand)) + "</strong><span>" + esc(channelName(item.channel)) + "</span><span>" + esc(typeName(item.type)) + "</span>" + when(item.datetime || item.date) + praiseBadge(item) + badge(item) + "</div>" +
      quote(item.title, itemSources(item)) +
      (bits.length ? '<div class="mrow">' + bits.join("") + "</div>" : "") +
      feedbackButton(item) +
      "</article>";
  }

  const SCORE_WEIGHT = { new: 1, recent: 0.75, year: 0.4, old: 0.1, unk: 0.1 };
  const LOW_N = 10;

  function dayKey(value) {
    const day = String(value || "").slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : "";
  }
  // Age is measured from the latest collection day on the loaded evidence.
  // generated_at is when a file was written, not when the posts were collected.
  function latestCollectedDay() {
    let latest = "";
    function consider(value) {
      const day = dayKey(value);
      if (day > latest) latest = day;
    }
    const data = state.data || {};
    consider((data.meta || {}).collected_date);
    (data.items || []).forEach(function (item) {
      consider(item.collected_at);
      consider((item.label || {}).labeled_at);
    });
    (data.social_accounts || []).forEach(function (row) {
      consider(row.collected_at);
      consider(row.counts_collected);
      consider(row.followers_collected);
    });
    (data.accounts || []).forEach(function (row) { consider(row.collected_at); });
    (data.coverage || []).forEach(function (row) { consider(row.collected_at); });
    (data.coverage_previous || []).forEach(function (row) { consider(row.collected_at); });
    (data.hold_snapshots || []).forEach(function (row) { consider(row.collected_at); });
    (data.ad_counts || []).forEach(function (row) { consider(row.collected_at); });
    const history = data.history || {};
    consider(history.collected_at);
    (history.snapshots || []).forEach(function (row) { consider(row.collected_at); });
    (((data.alerts || {}).alerts) || []).forEach(function (row) { consider(row.collected); });
    return latest;
  }
  let scoreAsOfCache = { data: null, ms: null };
  function scoreAsOfUtc() {
    const data = state.data;
    if (!data) return null;
    if (scoreAsOfCache.data === data && scoreAsOfCache.ms != null) return scoreAsOfCache.ms;
    const day = latestCollectedDay();
    if (!day) return null;
    const parts = day.split("-");
    const ms = Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    scoreAsOfCache = { data: data, ms: Number.isFinite(ms) ? ms : null };
    return scoreAsOfCache.ms;
  }
  function ageDays(iso) {
    if (!iso || String(iso).length < 10) return null;
    const parts = String(iso).slice(0, 10).split("-");
    if (parts.length !== 3) return null;
    const asOf = scoreAsOfUtc();
    if (asOf == null) return null;
    const day = Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (!Number.isFinite(day)) return null;
    return Math.round((asOf - day) / 86400000);
  }
  function scoreBucket(age) {
    if (age == null || age < 0) return "unk";
    if (age <= 7) return "new";
    if (age <= 30) return "recent";
    if (age <= 365) return "year";
    return "old";
  }
  function sentimentValue(item) {
    const label = item.label || {};
    const sentiment = label.sentiment;
    const severe = sentiment === "negative" && (label.topics || []).indexOf("quality complaint") !== -1;
    if (sentiment === "positive") return { v: 1, m: 1 };
    if (sentiment === "negative") return severe ? { v: -2, m: 2 } : { v: -1, m: 1 };
    if (sentiment === "neutral" || sentiment === "mixed") return { v: 0, m: 1 };
    return null;
  }
  function healthOf(rows) {
    let num = 0;
    let den = 0;
    const used = [];
    rows.forEach(function (row) {
      const value = sentimentValue(row);
      if (!value) return;
      const weight = SCORE_WEIGHT[scoreBucket(ageDays(row.date))];
      num += weight * value.v;
      den += weight * value.m;
      used.push(row);
    });
    const score = den ? Math.round(50 + 50 * num / den) : null;
    return { n: used.length, score: score, num: num, den: den, rows: used };
  }
  function productPool() {
    return state.data.items.filter(function (item) {
      if (!item.label) return false;
      if (!state.brands.has(item.brand)) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (!inDates(item.date)) return false;
      if (item.type === "fan" || item.presenter || item.presenter_only || (item.label && item.label.presenter_only)) return false;
      if (!state.types.has(item.type)) return false;
      return true;
    });
  }
  function labeledPool(dropFans) {
    return state.data.items.filter(function (item) {
      if (!item.label) return false;
      if (!state.brands.has(item.brand)) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (!inDates(item.date)) return false;
      if (!state.types.has(item.type)) return false;
      if (!state.praise && (item.presenter_only || (item.label && item.label.presenter_only))) return false;
      if ((dropFans || !state.presenter) && (item.type === "fan" || item.presenter)) return false;
      return true;
    });
  }
  function scoreSources(rows) {
    return rows.map(function (item) { return labelSources(item)[0]; }).filter(goodSource);
  }
  function scoreButton(health, brand, kind) {
    if (health.score == null || !health.n) return nodata();
    const sources = scoreSources(health.rows);
    if (sources.length !== health.n) return nodata();
    const indicative = health.n < LOW_N ? " indicative" : "";
    return '<button type="button" class="ev metric score-num' + indicative + '" data-brand="' + esc(brand) + '" data-score="' + kind + '" data-evidence="' + enc(sources) + '">' + esc(String(health.score)) + "</button>";
  }
  function nButton(health, brand, kind) {
    if (!health.n) return nodata();
    const sources = scoreSources(health.rows);
    if (sources.length !== health.n) return nodata();
    return '<button type="button" class="ev metric sentiment-n" data-brand="' + esc(brand) + '" data-n="' + kind + '" data-evidence="' + enc(sources) + '">' + esc(String(health.n)) + "</button>";
  }
  function bandOf(score) {
    if (score == null) return ["na", t("no_data")];
    if (score >= 60) return ["ok", t("healthy")];
    if (score >= 40) return ["watch", t("watch")];
    return ["risk", t("risk")];
  }
  function scoreArc(score, color) {
    var value = score == null ? 0 : Math.max(0, Math.min(100, Number(score)));
    var arc = score == null ? "" : '<path d="M14 62 A46 46 0 0 1 106 62" fill="none" stroke="' + esc(color || "#1A1814") + '" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="' + value + ' 100"/>';
    return '<svg viewBox="0 0 120 74" aria-hidden="true">' +
      '<path d="M14 62 A46 46 0 0 1 106 62" fill="none" stroke="#E4E0D6" stroke-width="10" stroke-linecap="round"/>' +
      arc + "</svg>";
  }
  function bandIcon(kind) {
    if (kind === "ok") {
      return '<svg class="band-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
        '<circle cx="9" cy="10" r="1.15" fill="currentColor"/><circle cx="15" cy="10" r="1.15" fill="currentColor"/>' +
        '<path d="M7.6 13.4c1.3 2.5 2.8 3.6 4.4 3.6s3.1-1.1 4.4-3.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    }
    if (kind === "risk") {
      return '<svg class="band-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
        '<circle cx="9" cy="10" r="1.15" fill="currentColor"/><circle cx="15" cy="10" r="1.15" fill="currentColor"/>' +
        '<path d="M7.6 17.2c1.3-2.5 2.8-3.6 4.4-3.6s3.1 1.1 4.4 3.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    }
    if (kind === "watch") {
      return '<svg class="band-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.2" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
        '<path d="M14.6 14.6L20.2 20.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    }
    return "";
  }
  function splitBar(rows) {
    const counts = { positive: 0, neutral: 0, mixed: 0, negative: 0 };
    rows.forEach(function (row) {
      const name = (row.label || {}).sentiment;
      if (counts[name] != null) counts[name] += 1;
    });
    const total = counts.positive + counts.neutral + counts.mixed + counts.negative || 1;
    return '<div class="sentbar" aria-hidden="true">' +
      '<i class="pos" style="width:' + (100 * counts.positive / total) + '%"></i>' +
      '<i class="neu" style="width:' + (100 * counts.neutral / total) + '%"></i>' +
      '<i class="mix" style="width:' + (100 * counts.mixed / total) + '%"></i>' +
      '<i class="neg" style="width:' + (100 * counts.negative / total) + '%"></i></div>';
  }
  function topicPoints(rows, den) {
    const table = {};
    rows.forEach(function (row) {
      const value = sentimentValue(row);
      if (!value || !value.v || !den) return;
      const weight = SCORE_WEIGHT[scoreBucket(ageDays(row.date))];
      const tags = (row.label.topics && row.label.topics.length) ? row.label.topics : ["other"];
      const share = 50 * weight * value.v / den / tags.length;
      tags.forEach(function (tag) {
        const side = share > 0 ? "up" : "dn";
        const key = side + "|" + tag;
        const entry = table[key] || { tag: tag, side: side, pts: 0, rows: [] };
        entry.pts += share;
        entry.rows.push(row);
        table[key] = entry;
      });
    });
    return Object.keys(table).map(function (key) { return table[key]; });
  }
  function driverLine(rows) {
    const health = healthOf(rows);
    if (!health.n) return t("no_data");
    const points = topicPoints(rows, health.den);
    const up = points.filter(function (row) { return row.side === "up"; }).sort(function (a, b) { return b.pts - a.pts; })[0];
    const down = points.filter(function (row) { return row.side === "dn"; }).sort(function (a, b) { return a.pts - b.pts; })[0];
    const name = function (topic) {
      const configured = (state.data.topics || []).find(function (row) { return row.id === topic; });
      return configured ? (state.lang === "th" ? configured.th : configured.en) : topic;
    };
    if (up && down) return t("lifted") + " " + name(up.tag) + ". " + t("pulled") + " " + name(down.tag) + ".";
    if (up) return t("lifted") + " " + name(up.tag) + ".";
    if (down) return t("pulled") + " " + name(down.tag) + ".";
    return t("no_data");
  }
  function checkyHref() {
    return (state.data.meta && state.data.meta.checky_url) || "https://github.com/noppasit-nit/Malee-s-CI/blob/main/data/checky_results_all.csv";
  }
  function batchBreakdown(rows) {
    const batches = {};
    rows.forEach(function (item) {
      const batch = (item.label && item.label.checky_batch) || "?";
      if (!batches[batch]) batches[batch] = { agree: 0, disagree: 0, n: 0 };
      batches[batch].n += 1;
      if (item.label.checky_status === "agree") batches[batch].agree += 1;
      if (item.label.checky_status === "disagree") batches[batch].disagree += 1;
    });
    return Object.keys(batches).sort().map(function (batch) {
      const bag = batches[batch];
      return "Batch " + batch + ": " + bag.agree + " agree, " + bag.disagree + " disagree (" + bag.n + ")";
    }).join(". ");
  }
  function agreementBar() {
    if (!state.data.meta.pilot_mode) return "";
    const rows = state.data.items.filter(function (item) { return item.label && (item.label.checky_status === "agree" || item.label.checky_status === "disagree"); });
    const agree = rows.filter(function (item) { return item.label.checky_status === "agree"; });
    if (!rows.length) return '<p class="pilot" data-pilot="1">' + nodata() + "</p>";
    const fileName = (state.data.meta && state.data.meta.checky_file) || "checky_results_all.csv";
    const sources = rows.map(function (item) {
      const batch = item.label.checky_batch ? "batch " + item.label.checky_batch : "batch not on the check file";
      return {
        url: item.url,
        collected_at: item.label.labeled_at,
        method: item.label.method + "; labels.checky_status. Independent rows are in " + fileName + ".",
        label: item.label.checky_status + " · " + batch
      };
    });
    sources.unshift({
      url: checkyHref(),
      collected_at: (state.data.meta && state.data.meta.checky_checked_at) || "2026-11-30T16:43:27+07:00",
      method: "Checky independent review in " + fileName + ". The figure is labels.checky_status. Hover shows the per-batch breakdown.",
      label: batchBreakdown(rows)
    });
    const pct = (Math.round(1000 * agree.length / rows.length) / 10).toFixed(1);
    const shown = agree.length + "/" + rows.length + " (" + pct + "%)";
    const ruleRows = rows.filter(function (item) {
      return item.label.checky_status === "disagree" && String(item.label.checky_note || "").indexOf("presenter praise positive") !== -1;
    });
    const ruleSources = ruleRows.map(function (item) {
      return { url: item.url, collected_at: item.label.labeled_at, method: item.label.method, label: item.label.checky_note };
    });
    const ruleBit = ruleRows.length
      ? metric({ display: String(ruleRows.length), sources: ruleSources }) + " " + esc(t("rule_note"))
      : "";
    return '<p class="pilot agree-line" data-pilot="1"><span class="k">' + esc(t("agree")) + "</span> " +
      metric({ display: shown, sources: sources }) +
      ' <span class="unverified">' + esc(t("unverified")) + "</span> " +
      ' <a href="' + esc(checkyHref()) + '">' + esc(t("checky_file")) + "</a> " +
      ruleBit + "</p>";
  }
  function applyTab() {
    ["overview", "scores", "posts", "notes"].forEach(function (id) {
      const panel = document.getElementById("panel-" + id);
      if (panel) panel.hidden = state.tab !== id;
    });
    document.querySelectorAll("#tabs [data-tab]").forEach(function (button) {
      const on = button.dataset.tab === state.tab;
      button.setAttribute("aria-selected", on ? "true" : "false");
      button.tabIndex = on ? 0 : -1;
    });
    renderSiteBar();
    if (state.tab === "posts") drawCharts(state.lastPosts || []);
    if (state.tab === "scores") {
      drawSentimentCharts();
      drawTrendCharts();
    }
  }
  function land(target) {
    var node = target || null;
    if (!node) {
      var panel = document.getElementById("panel-" + state.tab);
      node = panel ? (panel.querySelector("h2.panel-title") || panel.querySelector("h2") || panel) : null;
    }
    if (!node) return;
    if (node.tagName === "DETAILS") node.open = true;
    var head = node.matches && node.matches("h1, h2, h3") ? node : (node.querySelector ? node.querySelector("h2, h3") : null);
    var focusNode = head || node;
    focusNode.setAttribute("tabindex", "-1");
    var offset = pinOffset() + 12;
    var top = focusNode.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    focusNode.focus({ preventScroll: true });
  }
  function windowRows(mode, windowName) {
    return state.data.items.filter(function (item) {
      if (!item.label) return false;
      const win = (item.label && item.label.window) || item.window || "";
      if (win !== windowName) return false;
      if (!state.brands.has(item.brand)) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (!state.types.has(item.type)) return false;
      if (mode === "without") {
        if (item.type === "fan" || item.presenter) return false;
        if (item.presenter_only || item.label.presenter_only) return false;
        return true;
      }
      if (!state.praise && (item.presenter_only || item.label.presenter_only)) return false;
      if (!state.presenter && (item.type === "fan" || item.presenter)) return false;
      return true;
    });
  }
  function activeMode() {
    return state.scoreMode === "without" ? "without" : "with";
  }
  function oneDecimal(value) {
    const rounded = Math.round(value * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  }
  function deltaParts(cur, prev) {
    if (!cur || !prev || cur.score == null || prev.score == null) return null;
    const diff = cur.score - prev.score;
    const shown = diff === 0 ? "0" : (diff > 0 ? "+" : "−") + String(Math.abs(diff));
    const sources = scoreSources(cur.rows.concat(prev.rows));
    if (sources.length !== cur.n + prev.n) return null;
    const low = (cur.n > 0 && cur.n < LOW_N) || (prev.n > 0 && prev.n < LOW_N);
    return { diff: diff, shown: shown, sources: sources, low: low };
  }
  function deltaHtml(cur, prev) {
    const part = deltaParts(cur, prev);
    if (!part) return nodata();
    return metric({ display: part.shown, sources: part.sources }) + (part.low ? ' <span class="low">' + esc(t("indicative")) + "</span>" : "");
  }
  function deltaChip(part) {
    const cls = "delta " + (part.diff < 0 ? "down" : part.diff > 0 ? "up" : "") + (part.low ? " low" : "");
    const arrow = part.diff < 0 ? "▼ " : part.diff > 0 ? "▲ " : "";
    const word = part.diff < 0 ? t("word_down") : part.diff > 0 ? t("word_up") : t("word_flat");
    const star = part.low ? ' <span class="star" title="' + esc(t("indicative")) + '">*</span>' : "";
    const flag = part.low ? ' <span class="unverified">' + esc(t("unverified")) + "</span>" : "";
    return '<span class="' + cls + '">' + arrow + metric({ display: part.shown, sources: part.sources }) + " " + esc(word) + star + flag + "</span>";
  }
  function roleName(name) {
    const key = ROLE_KEY[name];
    return key ? t(key) : name;
  }
  function lineFor(line) {
    if (state.lang !== "th") return line;
    return LINE_TH[line] || line;
  }
  function joinNames(models) {
    const names = models.map(function (row) { return row.brand.name; });
    if (names.length <= 1) return names[0] || "";
    if (state.lang === "th") return names.join(" และ ");
    if (names.length === 2) return names[0] + " and " + names[1];
    return names.slice(0, -1).join(", ") + ", and " + names[names.length - 1];
  }
  function mergedPart(models) {
    const sources = [];
    models.forEach(function (row) { row.part.sources.forEach(function (source) { sources.push(source); }); });
    return { diff: models[0].part.diff, shown: models[0].part.shown, sources: sources, low: models[0].part.low };
  }
  function moveSentence(models, mostKey, alsoKey) {
    const groups = [];
    models.forEach(function (row) {
      const key = row.part.diff + (row.part.low ? "*" : "");
      const last = groups[groups.length - 1];
      if (last && last.key === key) last.items.push(row);
      else groups.push({ key: key, items: [row] });
    });
    return groups.map(function (group, index) {
      const part = mergedPart(group.items);
      const note = part.low ? ", " + t("indicative_only") : "";
      const verb = index === 0 ? t(mostKey) : t(alsoKey);
      var arrow = part.diff < 0 ? "▼ " : part.diff > 0 ? "▲ " : "";
      var word = part.diff < 0 ? t("word_down") : part.diff > 0 ? t("word_up") : t("word_flat");
      var bit = arrow + metric({ display: part.shown, sources: part.sources }) + " " + esc(word);
      return esc(joinNames(group.items)) + " " + esc(verb) + " (" + bit + esc(note) + ")";
    }).join("; ") + ".";
  }
  function briefingHtml(models) {
    const fell = models.filter(function (row) { return row.part && row.part.diff < 0; })
      .sort(function (a, b) { return a.part.diff - b.part.diff || a.brand.name.localeCompare(b.brand.name); });
    if (fell.length) return moveSentence(fell, "fell_most", "also_fell");
    const rose = models.filter(function (row) { return row.part && row.part.diff > 0; })
      .sort(function (a, b) { return b.part.diff - a.part.diff || a.brand.name.localeCompare(b.brand.name); });
    if (rose.length) return moveSentence(rose, "rose_most", "also_rose");
    return esc(t("brief_none"));
  }
  function switchHtml() {
    const withOn = state.scoreMode !== "without";
    return '<div class="score-switch" role="group">' +
      '<button type="button" data-score-mode="with" aria-pressed="' + (withOn ? "true" : "false") + '">' + esc(t("score_with")) + "</button>" +
      '<button type="button" data-score-mode="without" aria-pressed="' + (withOn ? "false" : "true") + '">' + esc(t("score_without")) + "</button>" +
      "</div>";
  }
  function topicName(id) {
    const configured = (state.data.topics || []).find(function (row) { return row.id === id; });
    return configured ? (state.lang === "th" ? configured.th : configured.en) : id;
  }
  function recencyChip(date) {
    const bucket = scoreBucket(ageDays(date));
    const key = { new: "recency_new", recent: "recency_recent", year: "recency_year", old: "recency_old" }[bucket] || "recency_unk";
    return '<span class="rb rb-' + esc(bucket) + '">' + esc(t(key)) + "</span>";
  }
  function addsLine(rows) {
    const health = healthOf(rows);
    if (!health.n || !health.den) return nodata();
    let upW = 0;
    let downW = 0;
    const upRows = [];
    const downRows = [];
    rows.forEach(function (row) {
      const value = sentimentValue(row);
      if (!value) return;
      const weight = SCORE_WEIGHT[scoreBucket(ageDays(row.date))];
      if (value.v > 0) { upW += weight * value.v; upRows.push(row); }
      if (value.v < 0) { downW += weight * Math.abs(value.v); downRows.push(row); }
    });
    const upHtml = upRows.length ? metric({ display: oneDecimal(50 * upW / health.den), sources: scoreSources(upRows) }) : esc(t("none_side"));
    const downHtml = downRows.length ? metric({ display: oneDecimal(50 * downW / health.den), sources: scoreSources(downRows) }) : esc(t("none_side"));
    return '<p class="how">' + esc(t("how_adds")) + ': <span class="formula">' + esc(t("baseline")) + "</span> + " + upHtml + " − " + downHtml + " = " + scoreButton(health, "", "part") + "</p>" +
      '<p class="driver">' + esc(driverLine(rows)) + "</p>";
  }
  function numMetric(entry) {
    if (!entry || !entry.summable) return null;
    const n = Number(entry.display);
    return Number.isFinite(n) ? n : null;
  }
  function engagementOf(item) {
    const metrics = item.metrics || {};
    let score = 0;
    let any = false;
    const sources = [];
    function add(key, factor) {
      const n = numMetric(metrics[key]);
      if (n == null) return false;
      score += n * factor;
      any = true;
      (metrics[key].sources || []).forEach(function (source) { sources.push(source); });
      return true;
    }
    if (!add("views", 0.01)) add("impressions", 0.01);
    if (!add("likes", 1)) add("reactions", 1);
    if (!add("comments", 2)) add("replies", 2);
    if (!add("shares", 1)) { add("reposts", 1); add("quotes", 1); }
    if (!any || !sources.length || !sources.every(goodSource)) return null;
    return { display: oneDecimal(score), sources: sources };
  }
  function evidencePack(urls, collected, method) {
    return (urls || []).filter(function (url) { return String(url || "").indexOf("http") === 0; }).map(function (url) {
      return { url: url, collected_at: collected || "2026-11-30", method: method || "recorded in the evidence file", label: "" };
    });
  }
  function filePack(file, urls) {
    if (!file) return [];
    const collected = file.generated_at || file.collected || "2026-11-30";
    const method = "Draft from the collected files. " + (file.note || "");
    return evidencePack(urls, collected, method);
  }
  function addDays(iso, days) {
    const parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3) return "";
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
    if (!Number.isFinite(date.getTime())) return "";
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  }
  function renderActions(root) {
    const file = state.data.recommendations;
    const recs = ((file && file.recommendations) || []).slice().sort(function (a, b) {
      const rank = { high: 0, medium: 1, low: 2 };
      return (rank[a.severity] == null ? 9 : rank[a.severity]) - (rank[b.severity] == null ? 9 : rank[b.severity]);
    });
    let html = "<h2>" + esc(t("actions_title")) + "</h2>";
    if (!recs.length) {
      html += "<p>" + nodata() + "</p>";
      root.innerHTML = html;
      return;
    }
    const suggested = addDays(state.data.meta.collected_date, 14);
    html += '<p class="fixed-note">' + esc(t("actions_fixed")) + "</p>";
    function actionCard(rec, index) {
      const sources = filePack(file, rec.evidence);
      const custom = ACTION_TITLES[rec.id];
      const title = custom ? (state.lang === "th" ? custom.th : custom.en) : (state.lang === "th" && rec.title_th ? rec.title_th : (rec.title_en || ""));
      const now = ((rec.actions || {}).now) || [];
      const owner = [rec.owner_team].concat(rec.support_teams || []).filter(Boolean).map(roleName).join(", ");
      let card = '<article class="action-box" id="action-' + esc(rec.id) + '"><span class="num-badge">' + String(index + 1) + "</span><h3>" + esc(title) + "</h3>";
      now.slice(0, 2).forEach(function (line) {
        card += '<p class="do">' + sourcedText(lineFor(line), sources) + "</p>";
      });
      card += '<p class="meta">' + esc(t("owner_label")) + " – " + esc(owner || t("no_data")) + " – " + esc(fmtShort(suggested) || t("no_data")) + "</p>";
      card += sources.length
        ? '<p><a class="ev evidence" data-evidence="' + enc(sources) + '" href="' + esc(sources[0].url) + '" target="_blank" rel="noopener">' + esc(t("evidence")) + "</a></p>"
        : "<p>" + nodata() + "</p>";
      const later = ((rec.actions || {}).d30 || []).concat((rec.actions || {}).d90 || []);
      if (later.length || rec.kpi) {
        card += "<details><summary class=\"toggle\" aria-expanded=\"false\">" + esc(t("later")) + "</summary>";
        later.forEach(function (line) {
          card += "<p>" + sourcedText(lineFor(line), sources) + "</p>";
        });
        if (rec.kpi) card += "<p><span class=\"k\">" + esc(t("kpi")) + "</span> " + sourcedText(lineFor(rec.kpi), sources) + "</p>";
        card += "</details>";
      }
      return card + "</article>";
    }
    html += '<div class="actions">' + recs.slice(0, 3).map(actionCard).join("") + "</div>";
    if (recs.length > 3) {
      html += '<details class="more-actions"><summary class="toggle" aria-expanded="false">' + esc(t("more_actions").replace("{n}", String(recs.length - 3))) + "</summary>";
      html += '<div class="actions">' + recs.slice(3).map(function (rec, index) { return actionCard(rec, index + 3); }).join("") + "</div></details>";
    }
    root.innerHTML = html;
  }
  function brandModels() {
    const mode = activeMode();
    const pool = mode === "without" ? productPool() : labeledPool(false);
    return selectedBrands().map(function (brand) {
      const rows = pool.filter(function (item) { return item.brand === brand.id; });
      const all = healthOf(labeledPool(false).filter(function (item) { return item.brand === brand.id; }));
      const bare = healthOf(productPool().filter(function (item) { return item.brand === brand.id; }));
      const headline = mode === "without" ? bare : all;
      const curWin = healthOf(windowRows(mode, "current").filter(function (item) { return item.brand === brand.id; }));
      const prevWin = healthOf(windowRows(mode, "previous").filter(function (item) { return item.brand === brand.id; }));
      return {
        brand: brand,
        rows: rows,
        all: all,
        bare: bare,
        headline: headline,
        cur: curWin,
        prev: prevWin,
        part: deltaParts(curWin, prevWin)
      };
    });
  }
  function scoreFace(health, brand, kind, part, scoreLow, band) {
    var iconKind = !scoreLow && band && (band[0] === "ok" || band[0] === "watch" || band[0] === "risk") ? band[0] : "";
    var label = scoreLow ? t("indicative") : band[1];
    var mark = scoreLow ? ' <span class="star">*</span> <span class="unverified">' + esc(t("unverified")) + "</span>" : "";
    return '<div class="gauge">' + scoreArc(health.score, brand.color) +
      '<div class="gauge-num">' + scoreButton(health, brand.id, kind) + "</div></div>" +
      '<p class="band-face">' + bandIcon(iconKind) + "<span>" + esc(label) + "</span>" + mark + "</p>" +
      '<p class="chip-row">' + (part ? deltaChip(part) : "") + "</p>";
  }
  function fixedScoreModels() {
    var channelNow = state.channel;
    var brandsNow = state.brands;
    state.channel = "all";
    state.brands = new Set((state.data.brands || []).map(function (brand) { return brand.id; }));
    var models = brandModels();
    state.channel = channelNow;
    state.brands = brandsNow;
    return models;
  }
  function renderBoard() {
    const root = document.getElementById("scoreboard");
    if (root && state.channel === "tiktok") {
      root.innerHTML = '<p class="hint" id="score-channel-note">' + esc(t("score_tiktok_only")) + "</p>";
      var readTik = document.getElementById("score-read-summary");
      if (readTik) readTik.innerHTML = '<span class="chev" aria-hidden="true"></span>' + esc(t("score_read"));
      var fellTik = document.getElementById("verdict-4-line");
      if (fellTik) fellTik.innerHTML = briefingHtml(fixedScoreModels());
      var rangeTik = document.getElementById("score-range-note");
      if (rangeTik) rangeTik.textContent = t("score_chips_note");
      return;
    }
    const mode = activeMode();
    const models = brandModels();
    const brief = document.getElementById("briefing");
    if (brief) brief.innerHTML = briefingHtml(models);
    const note = document.getElementById("presenter-note");
    if (note) {
      note.textContent = mode === "without"
        ? t("view_without_note")
        : (state.praise ? t("view_with_note") : t("view_with_nopraise"));
    }
    const rule = document.getElementById("score-rule");
    if (rule) rule.innerHTML = '<span class="formula">' + esc(t("score_rule")) + "</span>";
    let html = '<div class="board">';
    models.forEach(function (model) {
      const brand = model.brand;
      const headline = model.headline;
      const headlineKind = mode === "without" ? "nofan" : "all";
      const scoreLow = headline.n > 0 && headline.n < LOW_N;
      const band = bandOf(scoreLow ? null : headline.score);
      const part = model.part;
      const low = part ? part.low : false;
      const sources = scoreSources(headline.rows);
      const sourceBtn = sources.length === headline.n && headline.n
        ? sourcesLink(sources)
        : "";
      html += '<article class="bcard' + (brand.us ? " us" : "") + (low ? " change-low" : "") + '" data-brand-card="' + esc(brand.id) + '"' +
        ' data-brand-name="' + esc(brand.name) + '" data-delta="' + (part ? String(part.diff) : "") + '" data-low="' + (low ? "1" : "0") + '">' +
        '<div class="bhead">' + brandLogo(brand) + '<strong>' + esc(brand.name) + "</strong>" + (brand.us ? '<span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</div>" +
        scoreFace(headline, brand, headlineKind, part, scoreLow, band) +
        '<div class="card-foot"><p class="meta">' + esc(t("based_on")) + " " + nButton(headline, brand.id, "items") + " " + esc(itemsWord(headline.n)) + ".</p>" +
        "<p class=\"meta\">" + (sourceBtn || "&nbsp;") + "</p></div>" +
        "</article>";
    });
    html += "</div>";
    root.innerHTML = html;
    var read = document.getElementById("score-read-summary");
    if (read) read.innerHTML = '<span class="chev" aria-hidden="true"></span>' + esc(t("score_read"));
    var rangeNote = document.getElementById("score-range-note");
    if (rangeNote) rangeNote.textContent = t("score_chips_note");
    var fell = document.getElementById("verdict-4-line");
    if (fell) fell.innerHTML = briefingHtml(fixedScoreModels());
    const notes = document.getElementById("footnotes");
    if (notes) {
      notes.innerHTML = '<p class="note"><span class="star">*</span> <span class="caveat">' + esc(t("star_note")) + "</span></p>" +
        '<p class="note">' + esc(t("band_short")) + ' <span class="unverified">' + esc(t("unverified")) + "</span></p>";
    }
  }
  function renderDetail() {
    var root = document.getElementById("detail");
    if (!root) return;
    var id = state.focus || "malee";
    var brand = (state.data.brands || []).find(function (row) { return row.id === id; }) || state.data.brands[0];
    if (!brand) { root.innerHTML = ""; return; }
    var pool = labeledPool(false).filter(function (item) { return item.brand === brand.id; });
    var health = healthOf(pool);
    var html = "<h2>" + esc(t("moved_title").replace("{brand}", brand.name)) + "</h2>";
    if (!health.n || !health.den) {
      root.innerHTML = html + "<p>" + nodata() + "</p>";
      return;
    }
    var points = topicPoints(pool, health.den).sort(function (a, b) { return a.pts - b.pts || a.tag.localeCompare(b.tag); });
    html += '<div class="mover-list">';
    points.forEach(function (entry) {
      var shown = (entry.pts >= 0 ? "+" : "−") + Math.abs(entry.pts).toFixed(1);
      var arrow = entry.pts < 0 ? "▼" : entry.pts > 0 ? "▲" : "";
      var word = entry.pts < 0 ? t("word_down") : entry.pts > 0 ? t("word_up") : t("word_flat");
      var tone = entry.pts < 0 ? "down" : entry.pts > 0 ? "up" : "flat";
      var pack = moverItems(entry.rows);
      var open = pack.length ? ' class="mover" data-mover="' + enc(pack) + '" data-mover-title="' + esc(topicName(entry.tag)) + '"' : ' class="mover"';
      html += '<button type="button"' + open + '><span>' + esc(topicName(entry.tag)) + '</span><span class="delta ' + tone + '">' + arrow + " " + esc(shown) + " " + esc(word) + "</span></button>";
    });
    html += "</div>";
    root.innerHTML = html;
  }
  function renderSummary(root) {
    const summary = state.data.summary;
    let html = '<details><summary class="toggle" aria-expanded="false">' + esc(t("campaign_notes_title")) + '</summary><p class="hint">' + esc(t("summary_hint")) + "</p>";
    if (!state.data.sections.summary || !summary) {
      html += "<p>" + nodata() + " " + esc(t("no_summary")) + "</p></details>";
      root.innerHTML = html;
      return;
    }
    html += '<aside class="card"><h3>' + esc(t("caveat_title")) + "</h3><ul>" +
      '<li class="caveat">' + esc(t("caveat_x")) + "</li>" +
      '<li class="caveat">' + esc(t("caveat_comments")) + "</li>" +
      '<li class="caveat">' + esc(t("caveat_ads")) + "</li>" +
      '<li class="caveat">' + esc(t("caveat_labels")) + "</li></ul></aside>";
    const windowLabel = state.lang === "th" ? summary.window.label_th : summary.window.label_en;
    html += '<p class="hint"><span class="literal">' + esc(windowLabel || "") + "</span> " + when(summary.window.start) + " – " + when(summary.window.end) + "</p>";
    const moves = (summary.moves || []).filter(function (move) {
      if (state.channel !== "all" && (move.channels || []).indexOf(state.channel) === -1) return false;
      if ((move.brands || []).length && !move.brands.some(function (id) { return state.brands.has(id); })) return false;
      if (!inDates(move.date)) return false;
      return true;
    });
    if (!moves.length) {
      html += "<p>" + nodata() + " " + esc(t("filter_empty")) + "</p></details>";
      root.innerHTML = html;
      return;
    }
    moves.forEach(function (move) {
      const figures = (move.figures || []).filter(function (figure) {
        return !(figure.brands || []).length || figure.brands.some(function (id) { return state.brands.has(id); });
      }).map(function (figure) {
        const label = state.lang === "th" ? figure.label_th : figure.label_en;
        return '<div class="fig"><span class="lab">' + esc(label) + "</span>" + metric(figure.metric) + "</div>";
      }).join("");
      const evidence = (move.evidence || []).map(function (entry) {
        if (!goodSource(entry)) {
          return '<a href="' + esc(entry.url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>";
        }
        const text = entry.label && !(hasMeasurement(entry.label) && !goodSource(entry)) ? entry.label : t("open_source");
        return '<a class="ev evidence" data-evidence="' + enc([entry]) + '" href="' + esc(entry.url) + '" target="_blank" rel="noopener">' + esc(text) + "</a>";
      }).join("");
      html += '<article class="move"><h3>' + esc(state.lang === "th" ? move.title_th : move.title_en) + "</h3>" +
        "<p>" + when(move.date) + "</p>" +
        '<div class="figs">' + figures + "</div>" +
        '<div class="advice"><div><strong>' + esc(t("so_what")) + "</strong><p class=\"prose\">" + esc(state.lang === "th" ? move.so_what_th : move.so_what_en) + '</p></div>' +
        '<div><strong>' + esc(t("then_what")) + "</strong><p class=\"prose\">" + esc(state.lang === "th" ? move.then_what_th : move.then_what_en) + "</p></div></div>" +
        '<div class="evidence-row"><span class="k">' + esc(t("evidence")) + "</span>" + evidence + "</div></article>";
    });
    html += "</details>";
    root.innerHTML = html;
  }

  function clearCharts() {
    state.charts.splice(0).forEach(function (chart) { chart.destroy(); });
  }

  function drawCharts(posts) {
    clearCharts();
    registerChartTips();
    const host = document.getElementById("charts");
    if (!host || typeof Chart === "undefined") return;
    host.innerHTML = "";
    const channels = [];
    posts.forEach(function (post) {
      if (post.kind === "post" && post.week && channels.indexOf(post.channel) === -1) channels.push(post.channel);
    });
    channels.forEach(function (channelId) {
      const rows = posts.filter(function (post) { return post.kind === "post" && post.channel === channelId && post.week; });
      const weeks = Array.from(new Set(rows.map(function (row) { return row.week; }))).sort();
      const brands = selectedBrands().filter(function (brand) {
        return rows.some(function (row) { return row.brand === brand.id; });
      });
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = "<h3>" + platformIcon(channelId, channelName(channelId)) + esc(channelName(channelId)) + "</h3><p class=\"scale-note\">" + esc(t("scale_shared")) + "</p><div class=\"cv\"><canvas></canvas></div>";
      host.appendChild(card);
      const chart = new Chart(card.querySelector("canvas"), {
        type: "bar",
        data: {
          labels: weeks.map(function (week) { return fmtDate(week); }),
          datasets: brands.map(function (brand) {
            return {
              label: brand.name,
              backgroundColor: brand.color || "#1A1814",
              borderColor: "#1A1814",
              borderWidth: brand.us ? 2 : 1,
              data: weeks.map(function (week) {
                const count = rows.filter(function (row) { return row.brand === brand.id && row.week === week; }).length;
                return count || null;
              })
            };
          })
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: { legend: { position: "bottom" }, tooltip: { enabled: true, displayColors: false, padding: 6, caretSize: 4, cornerRadius: 0, backgroundColor: "#1A1814", titleColor: "#F6F4EF", bodyColor: "#F6F4EF" } },
          scales: {
            x: { ticks: { maxRotation: 0, autoSkip: true } },
            y: { beginAtZero: true, ticks: { precision: 0 } }
          }
        }
      });
      state.charts.push(chart);
    });
  }

  function renderFrequency(posts, comments, ads) {
    const root = document.getElementById("frequency");
    let html = "<h2>" + esc(t("freq_title")) + "</h2><p class=\"hint\">" + esc(t("freq_hint")) + "</p><p class=\"hint\">" + esc(t("monday")) + "</p>";
    html += '<p class="hint">' + esc(t("window_caption").replace("{w}", rangePhrase(state.from, state.to))) + "</p>";
    html += '<div id="charts" class="grid charts"></div>';
    html += '<div id="compare-rows"><h3>' + esc(t("compare_title")) + "</h3>" + compareRowsHtml(posts, comments, ads) + "</div>";
    html += '<details><summary class="toggle" aria-expanded="false">' + esc(t("more_detail")) + "</summary>";
    const holdChannels = new Set((state.data.hold_snapshots || []).map(function (row) { return row.channel; }));
    (state.data.channels || []).forEach(function (channel) {
      if (state.channel !== "all" && state.channel !== channel.id) return;
      const any = posts.some(function (post) { return post.kind === "post" && post.channel === channel.id; });
      if (any || holdChannels.has(channel.id)) return;
      html += '<div class="slot"><strong>' + esc(state.lang === "th" ? channel.label_th : channel.label_en) + '</strong><span class="pill ' + esc(channel.status) + '">' + esc(statusLabel(channel.status)) + "</span>" + nodata() + "</div>";
    });
    const holds = (state.data.hold_snapshots || []).filter(function (row) {
      if (!snapVisible(row)) return false;
      const channel = (state.data.channels || []).find(function (entry) { return entry.id === row.channel; });
      return channel && channel.status === "on_hold";
    });
    if (holds.length) {
      html += "<h3>" + esc(t("hold_title")) + "</h3><p class=\"hint\">" + esc(t("hold_note")) + "</p>";
      holds.forEach(function (row) {
        html += '<article class="card"><div class="post-top"><strong>' + esc(brandName(row.brand)) + "</strong><span>" + esc(channelName(row.channel)) + '</span><span class="pill on_hold">' + esc(t("hold_pill")) + "</span></div>" +
          '<div class="mrow"><span class="pair"><span class="k">' + esc(t("followers")) + "</span> " + metric(row.metrics.followers) + "</span>" +
          (row.metrics.followers_json ? '<span class="pair"><span class="k">' + esc(t("followers_json")) + "</span> " + metric(row.metrics.followers_json) + "</span>" : "") +
          '<span class="pair"><span class="k">' + esc(t("profile_posts")) + "</span> " + metric(row.metrics.posts) + "</span></div>" +
          (row.source_url ? '<p><a href="' + esc(row.source_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a> " + when(row.collected_at) + "</p>" : "") +
          "</article>";
      });
    }

    html += "<h3>" + esc(t("ads_title")) + "</h3><p class=\"hint\">" + esc(t("ads_note")) + "</p>";
    const adRows = (state.data.ad_counts || []).filter(snapVisible);
    if (!adRows.length) html += "<p>" + nodata() + "</p>";
    adRows.forEach(function (row) {
      const pageLabel = hasMeasurement(row.page) ? "" : row.page;
      const samePage = pageLabel && pageLabel.toLowerCase() === brandName(row.brand).toLowerCase();
      html += '<article class="card"><h3>' + esc(brandName(row.brand)) + (pageLabel && !samePage ? " · " + esc(pageLabel) : "") + "</h3>" +
        '<div class="mrow"><span class="pair"><span class="k">' + esc(t("official")) + "</span> " + metric(row.metrics.official_count) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("listed")) + "</span> " + metric(row.metrics.listed_ad_ids) + "</span></div>" +
        "<p class=\"hint\">" + esc(row.count_complete ? t("ids_complete") : t("ids_gap")) + "</p>" +
        "<p class=\"hint\">" + esc(row.has_next_page ? t("more_pages") : t("one_page")) + "</p>" +
        (row.source_url ? '<p><a href="' + esc(row.source_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a> " + when(row.collected_at) + "</p>" : "") +
        "</article>";
    });

    html += "<h3>" + esc(t("page_posts")) + "</h3>";
    const byBox = new Map();
    posts.filter(function (post) { return post.kind === "post"; }).forEach(function (post) {
      const key = post.channel + "|" + post.brand;
      if (!byBox.has(key)) byBox.set(key, []);
      byBox.get(key).push(post);
    });
    if (!byBox.size) html += "<p>" + nodata() + "</p>";
    Array.from(byBox.keys()).sort().forEach(function (key) {
      const parts = key.split("|");
      const open = parts[0] === "facebook" && parts[1] === "malee" ? " open" : "";
      const cards = byBox.get(key).map(postCard).join("");
      html += "<details class=\"postbox\"" + open + "><summary>" + esc(brandName(parts[1])) + " · " + esc(channelName(parts[0])) + "</summary>" + cards + "</details>";
    });

    html += "<h3>" + esc(t("preview_comments")) + "</h3>";
    if (!comments.length) html += "<p>" + nodata() + "</p>";
    else {
      html += "<details class=\"postbox\"><summary>" + esc(t("preview_comments")) + "</summary>" + comments.map(function (comment) {
        return '<article class="post"><div class="post-top"><strong>' + esc(brandName(comment.brand)) + "</strong>" + when(comment.date) + badge(comment) + "</div>" + quote(comment.title, itemSources(comment)) + feedbackButton(comment) + "</article>";
      }).join("") + "</details>";
    }

    html += "<h3>" + esc(t("saved_ads")) + "</h3>";
    if (!ads.length) html += "<p>" + nodata() + "</p>";
    else {
      html += "<details class=\"postbox\"><summary>" + esc(t("saved_ads")) + "</summary>" + ads.map(function (ad) {
        const pageLabel = hasMeasurement(ad.page) ? "" : ad.page;
        return '<article class="post"><div class="post-top"><strong>' + esc(brandName(ad.brand)) + "</strong><span>" + esc(pageLabel) + "</span>" + when(ad.datetime || ad.date) + "</div>" + quote(ad.title, itemSources(ad)) + feedbackButton(ad) + "</article>";
      }).join("") + "</details>";
    }
    html += "</details>";
    root.innerHTML = html;
    drawCharts(posts);
  }

  function renderActivities(root) {
    let html = "<h2>" + esc(t("timeline_title")) + "</h2>";
    if (!state.data.sections.activities || !state.data.activities) {
      html += "<p>" + nodata() + " " + esc(t("no_activities")) + "</p>";
      root.innerHTML = html;
      return;
    }
    const rows = state.data.activities.filter(function (row) {
      if (row.brand && !state.brands.has(row.brand)) return false;
      const channels = row.channels && row.channels.length ? row.channels : [row.channel];
      if (state.channel !== "all" && channels.indexOf(state.channel) === -1) return false;
      if (!inDates(row.date)) return false;
      return true;
    });
    if (!rows.length) {
      html += "<p>" + nodata() + " " + esc(t("filter_empty")) + "</p>";
      root.innerHTML = html;
      return;
    }
    rows.forEach(function (row) {
      const sources = row.sources || [];
      const metricRow = ["fb_metrics_as_shown", "active_meta_ads_matching", "labeled_items"].map(function (key) {
        const entry = row.metrics ? row.metrics[key] : null;
        if (!entry && !(row.metrics && key in row.metrics)) {
          return '<span class="pair"><span class="k">' + esc(t(key)) + "</span> " + nodata() + "</span>";
        }
        return '<span class="pair"><span class="k">' + esc(t(key)) + "</span> " + metric(entry) + "</span>";
      }).join("");
      html += '<article class="card"><div class="post-top"><strong>' + esc(brandName(row.brand)) + "</strong><span>" + esc((row.channels || [row.channel]).map(channelName).join(", ")) + "</span><span>" + esc(row.type || "") + "</span>" + when(row.date) + "</div>" +
        quote(row.title, sources) +
        '<div class="mrow">' + metricRow + "</div>" +
        (row.note && !hasMeasurement(row.note) ? "<p class=\"hint\">" + esc(row.note) + "</p>" : "") +
        "</article>";
    });
    root.innerHTML = html;
  }

  function renderPrices(root) {
    const products = Array.from(new Set((state.data.products || []).map(function (row) { return row.name_en || row.id || ""; }).concat((state.data.prices || []).map(function (row) { return row.product; })).filter(Boolean)));
    const categories = Array.from(new Set((state.data.products || []).map(function (row) { return row.category_en || ""; }).concat((state.data.prices || []).map(function (row) { return row.category; })).filter(Boolean)));
    const productOptions = ['<option value="all">' + esc(t("all")) + "</option>"].concat(products.map(function (name) {
      return '<option value="' + esc(name) + '"' + (state.priceProduct === name ? " selected" : "") + ">" + esc(name) + "</option>";
    })).join("");
    const categoryOptions = ['<option value="all">' + esc(t("all")) + "</option>"].concat(categories.map(function (name) {
      return '<option value="' + esc(name) + '"' + (state.priceCategory === name ? " selected" : "") + ">" + esc(name) + "</option>";
    })).join("");
    let html = "<h2>" + esc(t("prices_yet")) + "</h2><p class=\"hint\">" + esc(t("prices_note")) + "</p>";
    html += '<div class="filters-local">' +
      '<label class="fblock"><span class="k">' + esc(t("product")) + '</span><select id="price-product">' + productOptions + "</select></label>" +
      '<label class="fblock"><span class="k">' + esc(t("category")) + '</span><select id="price-category">' + categoryOptions + "</select></label>" +
      '<label class="fblock"><span class="k">' + esc(t("price_min")) + '</span><input id="price-min" type="number" inputmode="decimal" value="' + esc(state.priceMin) + '"></label>' +
      '<label class="fblock"><span class="k">' + esc(t("price_max")) + '</span><input id="price-max" type="number" inputmode="decimal" value="' + esc(state.priceMax) + '"></label>' +
      "</div>";
    html += '<table class="resp"><thead><tr><th>' + esc(t("brand")) + "</th><th>" + esc(t("product")) + "</th><th>" + esc(t("category")) + "</th><th>" + esc(t("price")) + "</th><th>" + esc(t("channel")) + "</th><th>" + esc(t("date")) + "</th><th>" + esc(t("source")) + "</th></tr></thead><tbody>";
    let rows = state.data.prices || [];
    if (state.data.sections.prices) {
      rows = rows.filter(function (row) {
        if (row.brand && !state.brands.has(row.brand)) return false;
        if (state.channel !== "all" && row.channel && row.channel !== state.channel) return false;
        if (!inDates(row.date)) return false;
        if (state.priceProduct !== "all" && row.product !== state.priceProduct) return false;
        if (state.priceCategory !== "all" && row.category !== state.priceCategory) return false;
        if (state.priceMin || state.priceMax) {
          if (!row.metric || !row.metric.summable) return false;
          const value = Number(row.metric.display);
          if (state.priceMin && value < Number(state.priceMin)) return false;
          if (state.priceMax && value > Number(state.priceMax)) return false;
        }
        return true;
      });
    } else rows = [];
    if (!rows.length) {
      html += '<tr><td colspan="7">' + nodata() + "</td></tr>";
    } else {
      rows.forEach(function (row) {
        const link = row.metric && row.metric.sources[0]
          ? '<a href="' + esc(row.metric.sources[0].url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>"
          : nodata();
        html += "<tr><td>" + esc(brandName(row.brand)) + "</td><td>" + esc(row.product) + "</td><td>" + esc(row.category) + "</td><td>" + metric(row.metric) + "</td><td>" + esc(channelName(row.channel)) + "</td><td>" + when(row.date) + "</td><td>" + link + "</td></tr>";
      });
    }
    html += "</tbody></table>";
    root.innerHTML = html;
  }

  function renderSentiment(labeled) {
    const root = document.getElementById("sentiment");
    const mode = activeMode();
    const current = windowRows(mode, "current");
    const previous = windowRows(mode, "previous");
    let html = "<h2>" + esc(t("sentiment_title")) + "</h2>";
    var unlabelled = unlabelledCommentCount();
    if (unlabelled) html += "<p class=\"hint\">" + esc(t("unlabelled_note").replace("{n}", String(unlabelled))) + "</p>";
    if (!state.data.sections.sentiment) {
      html += "<p>" + nodata() + " " + esc(t("no_labels")) + "</p>";
      root.innerHTML = html;
      return;
    }
    html += '<details><summary class="toggle" aria-expanded="false">' + esc(t("more_detail")) + '</summary><div class="board sent-board">';
    selectedBrands().forEach(function (brand) {
      const rows = current.filter(function (item) { return item.brand === brand.id; });
      const prevRows = previous.filter(function (item) { return item.brand === brand.id; });
      const health = healthOf(rows);
      const prev = healthOf(prevRows);
      const indicative = health.n > 0 && health.n < LOW_N;
      const band = bandOf(indicative ? null : health.score);
      const open = state.sentFocus === brand.id ? " open" : "";
      const sentPart = deltaParts(health, prev);
      html += '<article class="bcard' + (brand.us ? " us" : "") + (indicative ? " indicative" : "") + '" data-sent-brand="' + esc(brand.id) + '">' +
        '<div class="bhead">' + brandLogo(brand) + '<strong>' + esc(brand.name) + "</strong>" + (brand.us ? '<span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</div>" +
        scoreFace(health, brand, mode === "without" ? "nofan" : "all", sentPart, indicative, band) +
        '<p class="pair"><span class="k">' + esc(t("vs_period")) + ' <span class="formula">' + esc(t("prev_window")) + "</span></span></p>" +
        '<p class="pair"><span class="k">n</span> ' + nButton(health, brand.id, "sent") + ' <span class="k">n</span> ' + nButton(prev, brand.id, "sent-prev") +
        (prev.n > 0 && prev.n < LOW_N ? ' <span class="low">' + esc(t("indicative")) + "</span>" : "") + "</p>" +
        "</article>";
      void open;
    });
    html += "</div></details>";
    html += '<div id="sent-charts" class="grid charts"></div>';
    html += '<p><a href="#posts" data-goto="posts" data-goto-id="praise-wrap">' + esc(t("praise_title")) + "</a></p>";
    html += '<details class="more" id="score-more"><summary class="toggle" aria-expanded="false">' + esc(t("more_charts")) + "</summary>";
    html += kpiStrip(current);
    html += keywordChips(current);
    html += "";
    html += driverBlock(current);
    html += complaintsTable(current);
    html += mentionFeed(current.concat(previous));
    html += "</details>";
    root.innerHTML = html;
  }
  function kpiStrip(rows) {
    if (!rows.length) return "<p>" + nodata() + "</p>";
    const pos = rows.filter(function (item) { return item.label.sentiment === "positive"; });
    const neg = rows.filter(function (item) { return item.label.sentiment === "negative"; });
    const malee = rows.filter(function (item) { return item.brand === "malee"; });
    const net = rows.length ? (pos.length - neg.length) / rows.length : null;
    const comp = rows.length ? neg.length / rows.length : null;
    const topics = {};
    neg.forEach(function (item) {
      const tags = (item.label.topics && item.label.topics.length) ? item.label.topics : ["other"];
      tags.forEach(function (tag) {
        if (!topics[tag]) topics[tag] = [];
        topics[tag].push(item);
      });
    });
    let top = "";
    let topRows = [];
    Object.keys(topics).forEach(function (tag) {
      if (topics[tag].length > topRows.length) { top = tag; topRows = topics[tag]; }
    });
    function pct(value, sourceRows) {
      if (value == null || !sourceRows.length) return nodata();
      const sources = scoreSources(sourceRows);
      if (sources.length !== sourceRows.length) return nodata();
      return metric({ display: oneDecimal(value * 100) + "%", sources: sources });
    }
    const issue = top ? '<span>' + esc(topicName(top)) + '</span> <span class="pair"><span class="k">n</span> ' + nButton(healthOf(topRows), "malee", "issue") + "</span>" : nodata();
    return '<div class="kpis">' +
      kpi(t("kpi_mentions"), nMetric(rows)) +
      kpi(t("kpi_net"), pct(net, rows)) +
      kpi(t("kpi_complaints"), pct(comp, rows)) +
      kpi(t("kpi_issue"), issue) +
      kpi(t("kpi_sov"), pct(rows.length ? malee.length / rows.length : null, rows)) +
      "</div>";
  }
  function kpi(label, valueHtml) {
    return '<article class="kpi"><div class="pair"><span class="k">' + esc(label) + "</span> " + valueHtml + "</div></article>";
  }
  function keywordChips(rows) {
    const topics = {};
    rows.forEach(function (item) {
      (item.label.topics || []).forEach(function (tag) {
        if (!topics[tag]) topics[tag] = [];
        topics[tag].push(item);
      });
    });
    const keys = Object.keys(topics).sort(function (a, b) { return topics[b].length - topics[a].length; }).slice(0, 8);
    if (!keys.length) return "";
    let html = '<div class="chips"><span class="k">' + esc(t("keywords")) + "</span>";
    keys.forEach(function (tag) {
      const on = state.keyword === tag ? " on" : "";
      html += '<button type="button" class="chip' + on + '" data-keyword="' + esc(tag) + '">' + esc(topicName(tag)) + "</button>";
    });
    if (state.keyword) html += '<button type="button" class="chip" data-keyword="">' + esc(t("keyword_clear")) + "</button>";
    return html + "</div>";
  }
  function alertsPanel() {
    const file = state.data.alerts;
    const alerts = (file && file.alerts) || [];
    let html = "<h3>" + esc(t("alerts_title")) + "</h3>";
    if (!alerts.length) return html + "<p>" + nodata() + "</p>";
    html += '<div class="stack">';
    alerts.forEach(function (alert) {
      const sources = filePack(file, alert.evidence);
      const title = state.lang === "th" && alert.title_th ? alert.title_th : (alert.title_en || "");
      const sev = alert.severity ? '<span class="pill sev-' + esc(alert.severity) + '">' + esc(t(alert.severity) || alert.severity) + "</span>" : "";
      html += '<article class="card alert"><div class="post-top"><strong>' + esc(brandName(alert.brand)) + "</strong>" + sev + "</div>" +
        "<p>" + sourcedText(title, sources) + "</p>" +
        (alert.quote_th ? quote(alert.quote_th, sources) : "") +
        (alert.translation_en ? '<p class="tr">' + sourcedText(alert.translation_en, sources) + "</p>" : "") +
        "</article>";
    });
    return html + "</div>";
  }
  function recsPanel() {
    const file = state.data.recommendations;
    const recs = (file && file.recommendations) || [];
    let html = "<h3>" + esc(t("recs_title")) + "</h3>";
    if (!recs.length) return html + "<p>" + nodata() + "</p>";
    html += '<div class="stack">';
    recs.forEach(function (rec) {
      const sources = filePack(file, rec.evidence);
      const title = state.lang === "th" && rec.title_th ? rec.title_th : (rec.title_en || "");
      const sev = rec.severity ? '<span class="pill sev-' + esc(rec.severity) + '">' + esc(t(rec.severity) || rec.severity) + "</span>" : "";
      function acts(list, label) {
        if (!list || !list.length) return "";
        return "<p><span class=\"formula\">" + esc(label) + "</span> " + list.map(function (line) {
          return sourcedText(line, sources);
        }).join(" · ") + "</p>";
      }
      const actions = rec.actions || {};
      html += '<article class="card"><div class="post-top"><strong>' + sourcedText(title, sources) + "</strong>" + sev +
        '<span class="k">' + esc(t("owner")) + "</span> " + esc(rec.owner_team || t("no_data")) + "</div>" +
        "<p>" + sourcedText(rec.risk || "", sources) + "</p>" +
        acts(actions.now, t("act_now")) + acts(actions.d30, t("act_30")) + acts(actions.d90, t("act_90")) +
        (rec.kpi ? "<p><span class=\"k\">" + esc(t("kpi")) + "</span> " + sourcedText(rec.kpi, sources) + "</p>" : "") +
        "</article>";
    });
    return html + "</div>";
  }
  function driverBlock(rows) {
    const brandId = state.sentFocus || (selectedBrands()[0] && selectedBrands()[0].id) || "";
    const mine = rows.filter(function (item) { return item.brand === brandId; });
    let html = "<h3>" + esc(t("drivers")) + "</h3>";
    if (!mine.length) return html + "<p>" + nodata() + " " + esc(t("open_drivers")) + "</p>";
    const health = healthOf(mine);
    const points = topicPoints(mine, health.den).sort(function (a, b) { return Math.abs(b.pts) - Math.abs(a.pts); }).slice(0, 4);
    if (!points.length) return html + "<p>" + nodata() + "</p>";
    html += '<div class="stack">';
    points.forEach(function (entry) {
      const examples = entry.rows.slice().sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); }).slice(0, 2);
      const sources = scoreSources(entry.rows);
      const shown = (entry.pts >= 0 ? "+" : "−") + Math.abs(entry.pts).toFixed(1);
      html += '<article class="card"><div class="post-top"><strong>' + esc(topicName(entry.tag)) + "</strong> " +
        (sources.length ? '<button type="button" class="ev metric" data-evidence="' + enc(sources) + '">' + esc(shown) + "</button>" : nodata()) +
        ' <button type="button" class="ghost" data-keyword="' + esc(entry.tag) + '">' + esc(t("show_in_feed")) + "</button></div>";
      examples.forEach(function (item) {
        const src = labelSources(item);
        html += '<div class="quote-block">' + quote(item.label.evidence_quote || item.title, src) +
          (item.label.translation_en ? '<p class="tr">' + sourcedText(item.label.translation_en, src) + "</p>" : "") +
          '<p class="post-top"><span>' + esc(channelName(item.channel)) + "</span>" + when(item.date) + recencyChip(item.date) + badge(item) +
          (item.url ? ' <a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a>" : "") + "</p></div>";
      });
      html += "</article>";
    });
    return html + "</div>";
  }
  function complaintsTable() {
    return '<p><a href="#all-alerts">' + esc(t("complaints_title")) + "</a>. " + esc(t("dedupe_note")) + "</p>";
  }
  function severityOf(item) {
    const alerts = ((state.data.alerts || {}).alerts) || [];
    const hit = alerts.find(function (alert) { return (alert.evidence || []).indexOf(item.url) !== -1; });
    if (hit && hit.severity) return hit.severity;
    const topics = (item.label && item.label.topics) || [];
    if (topics.indexOf("quality complaint") !== -1) return "high";
    if (item.label.sentiment === "negative") return "medium";
    if (item.label.sentiment === "mixed") return "low";
    return "";
  }
  function ownerOf(item) {
    const recs = ((state.data.recommendations || {}).recommendations) || [];
    const hit = recs.find(function (rec) { return (rec.evidence || []).indexOf(item.url) !== -1; });
    if (hit && hit.owner_team) return hit.owner_team;
    const rules = [["quality complaint", "QA"], ["health", "QA"], ["taste", "Brand"], ["packaging", "Brand"], ["price", "Sales"], ["availability", "Sales"], ["promo/giveaway", "Marketing"], ["presenter", "Marketing"]];
    const topics = (item.label && item.label.topics) || [];
    for (let i = 0; i < rules.length; i += 1) {
      if (topics.indexOf(rules[i][0]) !== -1) return rules[i][1];
    }
    return "";
  }
  function mentionFeed(rows) {
    const q = (state.mentionQuery || "").trim().toLowerCase();
    let list = rows.filter(function (item) {
      if (state.keyword && (item.label.topics || []).indexOf(state.keyword) === -1) return false;
      if (!q) return true;
      const blob = ((item.label.evidence_quote || "") + " " + (item.label.translation_en || "") + " " + (item.title || "")).toLowerCase();
      return blob.indexOf(q) !== -1;
    });
    var seen = issueKeySet();
    list = list.filter(function (item) { return !seen[canonicalKey(item.url)]; });
    list = list.slice().sort(function (a, b) {
      if (state.mentionSort === "oldest") return String(a.date || "").localeCompare(String(b.date || ""));
      if (state.mentionSort === "negative") {
        const rank = { negative: 0, mixed: 1, neutral: 2, positive: 3 };
        return (rank[a.label.sentiment] || 9) - (rank[b.label.sentiment] || 9);
      }
      return String(b.date || "").localeCompare(String(a.date || ""));
    });
    state.mentionRows = list;
    let html = '<details class="postbox" id="mention-feed"' + (state.keyword || state.mentionQuery ? " open" : "") + "><summary class=\"toggle\" aria-expanded=\"" + (state.keyword || state.mentionQuery ? "true" : "false") + "\">" + esc(t("mention_feed")) + "</summary>";
    html += '<div class="frow">' +
      '<label class="fblock"><span class="k">' + esc(t("search")) + '</span><input id="mention-q" type="text" value="' + esc(state.mentionQuery) + '"></label>' +
      '<label class="fblock"><span class="k">' + esc(t("f_sort")) + '</span><select id="mention-sort">' +
      option("newest", t("sort_new")) + option("oldest", t("sort_old")) + option("negative", t("sort_neg")) +
      "</select></label>" +
      '<button type="button" class="ghost" id="mention-csv">' + esc(t("export_csv")) + "</button>" +
      '<button type="button" class="ghost" id="mention-print">' + esc(t("print")) + "</button></div>";
    if (!list.length) html += "<p>" + nodata() + "</p>";
    list.forEach(function (item) {
      const src = labelSources(item);
      html += '<article class="post"><div class="post-top"><strong>' + esc(brandName(item.brand)) + "</strong><span>" + esc(channelName(item.channel)) +
        "</span><span>" + esc(typeName(item.type)) + "</span><span>" + esc(sentimentName(item.label.sentiment)) + "</span>" + when(item.date) +
        praiseBadge(item) + badge(item) + "</div>" +
        quote(item.label.evidence_quote || item.title, src) +
        (item.label.translation_en ? '<p class="tr">' + sourcedText(item.label.translation_en, src) + "</p>" : "") +
        (item.label.campaign ? "<p class=\"hint\">" + esc(t("campaign")) + " " + sourcedText(item.label.campaign, src) + "</p>" : "") +
        "</article>";
    });
    return html + "</details>";
  }
  function option(value, label) {
    return '<option value="' + esc(value) + '"' + (state.mentionSort === value ? " selected" : "") + ">" + esc(label) + "</option>";
  }
  function trendMonths() {
    const months = [];
    const start = new Date(Date.UTC(2026, 9, 1));
    for (let i = 0; i < 12; i += 1) {
      const date = new Date(start.getTime());
      date.setUTCMonth(start.getUTCMonth() + i);
      months.push(date.toISOString().slice(0, 7));
    }
    return months;
  }
  function monthLabel(ym) {
    const parts = ym.split("-");
    const name = MONTHS[state.lang][Number(parts[1]) - 1] || parts[1];
    return name + " " + parts[0];
  }
  function windowForMonth(ym) {
    if (ym === "2026-10") return "previous";
    if (ym === "2026-11") return "current";
    const snaps = (state.data.history && state.data.history.snapshots) || [];
    const snap = snaps.find(function (row) { return row.month === ym && row.window; });
    return snap ? snap.window : "";
  }
  function weekMonday(iso) {
    const parts = String(iso || "").slice(0, 10).split("-");
    if (parts.length !== 3) return "";
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
    if (!Number.isFinite(date.getTime())) return "";
    const day = date.getUTCDay();
    const delta = day === 0 ? 6 : day - 1;
    date.setUTCDate(date.getUTCDate() - delta);
    return date.toISOString().slice(0, 10);
  }
  function frameEndWeek() {
    return weekMonday("2027-09-30");
  }
  function lastTwelveStart() {
    return weekMonday("2026-10-01");
  }
  function weeksFrom(start, end) {
    const weeks = [];
    let cursor = start;
    while (cursor && end && cursor <= end) {
      weeks.push(cursor);
      cursor = addDays(cursor, 7);
    }
    return weeks;
  }
  function trendChannels() {
    const channel = state.trendChannel || "all";
    if (channel === "facebook" || channel === "tiktok") return [channel];
    return ["facebook", "tiktok"];
  }
  function postsFor(brandId, channels) {
    return state.data.items.filter(function (item) {
      return item.kind === "post" && item.brand === brandId && item.date && channels.indexOf(item.channel) !== -1;
    });
  }
  function axisWeeks(posts, span) {
    const end = frameEndWeek();
    const dates = posts.map(function (item) { return item.date; }).filter(Boolean).sort();
    const earliest = dates.length ? weekMonday(dates[0]) : lastTwelveStart();
    const start = span === "recent" ? lastTwelveStart() : (earliest || lastTwelveStart());
    return weeksFrom(start && start <= end ? start : end, end);
  }
  function postSeries(brands, channels, weeks) {
    const series = {};
    const meta = {};
    const ranges = {};
    brands.forEach(function (brand) {
      const posts = postsFor(brand.id, channels);
      const dates = posts.map(function (item) { return item.date; }).filter(Boolean).sort();
      const min = dates[0] || "";
      const max = dates[dates.length - 1] || "";
      ranges[brand.id] = { min: min, max: max };
      const minWeek = min ? weekMonday(min) : "";
      const maxWeek = max ? weekMonday(max) : "";
      series[brand.id] = [];
      meta[brand.id] = [];
      weeks.forEach(function (week) {
        const rows = posts.filter(function (item) { return weekMonday(item.date) === week; });
        const inRange = !!(minWeek && maxWeek && week >= minWeek && week <= maxWeek);
        const sources = rows.map(function (item) {
          return { url: item.url, collected_at: item.collected_at, method: item.method, label: String(item.title || "").slice(0, 80) };
        }).filter(goodSource);
        if (!inRange) {
          series[brand.id].push(null);
          meta[brand.id].push({ week: week, count: null, inRange: false, sources: [] });
          return;
        }
        if (rows.length && sources.length !== rows.length) {
          series[brand.id].push(null);
          meta[brand.id].push({ week: week, count: null, inRange: true, sources: [] });
          return;
        }
        const bounds = [];
        if (!rows.length && dates.length) {
          const first = posts.find(function (item) { return item.date === min; });
          const last = posts.find(function (item) { return item.date === max; });
          [first, last].forEach(function (item) {
            if (!item) return;
            const source = { url: item.url, collected_at: item.collected_at, method: item.method + "; no dated post in this week inside the collected file", label: "measured zero inside the collected span" };
            if (goodSource(source)) bounds.push(source);
          });
        }
        if (!rows.length && !bounds.length) {
          series[brand.id].push(null);
          meta[brand.id].push({ week: week, count: null, inRange: true, sources: [] });
          return;
        }
        series[brand.id].push(rows.length);
        meta[brand.id].push({ week: week, count: rows.length, inRange: true, sources: rows.length ? sources : bounds });
      });
    });
    return { series: series, meta: meta, ranges: ranges };
  }
  function isQuarterMonth(ym) {
    const month = Number(String(ym).slice(5, 7));
    return month === 1 || month === 4 || month === 7 || month === 10;
  }
  function quarterWeekLabel(week) {
    for (let i = 0; i < 7; i += 1) {
      const day = addDays(week, i);
      const month = Number(day.slice(5, 7));
      const date = Number(day.slice(8, 10));
      if (date === 1 && day <= "2027-09-30" && (month === 1 || month === 4 || month === 7 || month === 10)) {
        return (MONTHS[state.lang][month - 1] || "") + " " + day.slice(2, 4);
      }
    }
    return "";
  }
  function shortMonth(ym) {
    const parts = String(ym).split("-");
    const name = MONTHS[state.lang][Number(parts[1]) - 1] || parts[1];
    return name + " " + String(parts[0]).slice(2);
  }
  function weekTick(iso) {
    const parts = String(iso).split("-");
    const name = MONTHS[state.lang][Number(parts[1]) - 1] || "";
    return Number(parts[2]) + " " + name + " " + parts[0];
  }
  function clearTrendCharts() {
    (state.trendCharts || []).forEach(function (chart) { chart.destroy(); });
    state.trendCharts = [];
  }
  function openSourcesAt(sources, x, y) {
    if (!sources || !sources.length || !sources.every(goodSource)) return;
    let probe = document.getElementById("src-probe");
    if (!probe) {
      probe = document.createElement("button");
      probe.id = "src-probe";
      probe.type = "button";
      probe.setAttribute("tabindex", "-1");
      probe.style.position = "fixed";
      probe.style.width = "1px";
      probe.style.height = "1px";
      probe.style.opacity = "0";
      probe.style.pointerEvents = "none";
      document.body.appendChild(probe);
    }
    probe.dataset.evidence = enc(sources);
    probe.style.left = Math.max(8, x) + "px";
    probe.style.top = Math.max(8, y) + "px";
    showPop(probe, true);
  }
  function brandLogo(brand) {
    const letter = esc(String(brand.name || "?").slice(0, 1));
    return '<img class="brand-logo" src="media/logos/' + esc(brand.id) + '.webp" alt="' + esc(brand.name) + '" width="28" height="28" data-fallback="' + letter + '" data-color="' + esc(brand.color || "#0A6B38") + '">';
  }
  function focusMonth() {
    const end = (((state.data.meta.windows || {}).current || {}).end) || "2026-12-01";
    return String(end).slice(0, 7);
  }
  function shiftMonth(ym, delta) {
    const parts = String(ym).split("-");
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1 + delta, 1));
    return date.toISOString().slice(0, 7);
  }
  function monthEnd(ym) {
    const parts = String(ym).split("-");
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]), 0));
    return date.toISOString().slice(0, 10);
  }
  function monthSequence(start, end) {
    const months = [];
    let cursor = start;
    while (cursor && cursor <= end) {
      months.push(cursor);
      cursor = shiftMonth(cursor, 1);
    }
    return months;
  }
  function filePosts(channel) {
    return state.data.items.filter(function (item) {
      return item.kind === "post" && item.date && item.channel === channel && String(item.id || "").indexOf("label:") !== 0;
    });
  }
  function accountsFor(brand, channel) {
    return (state.data.social_accounts || []).filter(function (row) {
      return row.brand === brand && row.channel === channel;
    });
  }
  function coverageRow(brand, channel) {
    return (state.data.coverage || []).find(function (row) {
      return row.brand === brand && row.channel === channel;
    }) || null;
  }
  function firstUrl(value) {
    const match = String(value || "").match(/https?:\/\/[^\s+]+/);
    return match ? match[0] : "";
  }
  function parseReach(text) {
    const source = String(text || "");
    const feedBack = source.match(/feed back to (\d{4}-\d{2}-\d{2})/);
    const onlyTo = source.match(/reaches back only to (\d{4}-\d{2}-\d{2})/);
    const reels = source.match(/reels(?: tab)? back to (\d{4}-\d{2}-\d{2})/);
    return { feed: (onlyTo && onlyTo[1]) || (feedBack && feedBack[1]) || "", reels: (reels && reels[1]) || "" };
  }
  function pageMonthStatus(account, ym) {
    const reach = parseReach(account.previous_coverage);
    const start = ym + "-01";
    const end = monthEnd(ym);
    if (reach.feed && reach.feed <= start) return "complete";
    if (reach.feed && reach.feed <= end) return "partial";
    if (reach.reels && reach.reels <= end) return "partial";
    return "nodata";
  }
  function combineStatus(list) {
    if (!list.length) return "nodata";
    if (list.indexOf("partial") !== -1) return "partial";
    if (list.every(function (status) { return status === "complete"; })) return "complete";
    if (list.indexOf("complete") !== -1) return "partial";
    return "nodata";
  }
  function facebookStatus(brand, ym) {
    return combineStatus(accountsFor(brand, "facebook").map(function (account) { return pageMonthStatus(account, ym); }));
  }
  function tiktokStatus(brand, ym) {
    const posts = filePosts("tiktok").filter(function (item) { return item.brand === brand; });
    const account = accountsFor(brand, "tiktok")[0];
    const dates = posts.map(function (item) { return item.date; }).sort();
    const oldest = dates.length ? dates[0].slice(0, 7) : "";
    const note = ((account && account.previous_coverage) || "") + " " + ((account && account.note) || "");
    if (ym > focusMonth()) return "nodata";
    if (!oldest) {
      if ((ym === "2026-10" || ym === focusMonth()) && String((account && account.previous_coverage) || "").toLowerCase().indexOf("complete") === 0) return "complete";
      return "nodata";
    }
    if (ym < oldest) {
      if (ym === "2026-10" && /no posts exist in oct/i.test(note)) return "complete";
      return "nodata";
    }
    if (ym === oldest && posts.length >= 40) return "partial";
    return "complete";
  }
  function xOfficialStatus(brand, ym) {
    const account = accountsFor(brand, "x")[0];
    if (!account || !firstUrl(account.counts_url || account.account_url) || /no official/i.test(account.note || "")) return "nodata";
    if (ym === "2026-10" || ym === focusMonth()) return "complete";
    return "nodata";
  }
  function publicStatus(channel, brand, ym) {
    if (channel === "x") {
      const row = coverageRow(brand, "x");
      if (!row || row.status !== "complete") return "nodata";
      if (ym === "2026-10" || ym === focusMonth()) return "complete";
      return "nodata";
    }
    const any = filePosts(channel).some(function (item) { return String(item.date).slice(0, 7) === ym; });
    if (!any) return "nodata";
    const row = coverageRow(brand, channel);
    if (row && row.status === "partial") return "partial";
    if (row && row.status === "complete") return "complete";
    return "nodata";
  }
  function ownStatus(channel, brand, ym) {
    if (channel === "facebook") return facebookStatus(brand, ym);
    if (channel === "tiktok") return tiktokStatus(brand, ym);
    if (channel === "x") return xOfficialStatus(brand, ym);
    return "nodata";
  }
  function monthPosts(channel, brand, ym, official) {
    return filePosts(channel).filter(function (item) {
      if (item.brand !== brand || String(item.date).slice(0, 7) !== ym) return false;
      if (channel !== "x") return true;
      const isOfficial = item.official === true;
      return official ? isOfficial : !isOfficial;
    });
  }
  function postSource(item) {
    const words = String(item.title || "").replace(/\s+/g, " ").trim().slice(0, 80);
    return {
      url: item.url,
      collected_at: item.collected_at,
      method: item.method,
      label: (item.date || "") + (words ? " · " + words : "")
    };
  }
  function accountSource(brand, channel, label) {
    const account = accountsFor(brand, channel)[0];
    const row = coverageRow(brand, channel);
    const accountUrl = account ? firstUrl(account.counts_url || account.account_url) : "";
    const accountDate = account ? (account.counts_collected || account.collected_at || "") : "";
    const accountMethod = account ? (account.counts_method || account.method || account.previous_coverage || "") : "";
    if (accountUrl && accountDate && accountMethod) {
      return { url: accountUrl, collected_at: accountDate, method: accountMethod, label: label };
    }
    if (row && String(row.evidence_url || "").indexOf("http") === 0 && row.collected_at && row.method) {
      return { url: row.evidence_url, collected_at: row.collected_at, method: row.method, label: label };
    }
    return null;
  }
  function sourcedPosts(posts, fallback) {
    const sources = posts.map(postSource).filter(goodSource);
    if (sources.length === posts.length && sources.length) return sources;
    if (!posts.length && fallback && goodSource(fallback)) return [fallback];
    return sources.length === posts.length ? sources : [];
  }
  // Provisional cutoffs, one place. Month-table colour uses ratioNum/ratioDen (1.5×)
  // and gapOwn posts, or gapPublic for public mentions. shadeMid and shadeHigh
  // are the older versus-Malee bands. They do not colour the heat tables.
  var COMPARE = { ratioNum: 3, ratioDen: 2, gapOwn: 3, gapPublic: 10, shadeMid: 3, shadeHigh: 6 };
  function gapFloor(table) {
    return table === "public" ? COMPARE.gapPublic : COMPARE.gapOwn;
  }
  function meetsRatio(bigger, smaller) {
    if (smaller === 0) return bigger > 0;
    return bigger * COMPARE.ratioDen >= smaller * COMPARE.ratioNum;
  }
  function shadeFor(bigger, smaller) {
    if (smaller === 0) return 3;
    var ratio = bigger / smaller;
    if (ratio >= COMPARE.shadeHigh) return 3;
    if (ratio >= COMPARE.shadeMid) return 2;
    return 1;
  }
  function formatRatio(bigger, smaller) {
    if (!smaller) return "";
    var tenths = Math.round(bigger * 10 / smaller);
    return Math.floor(tenths / 10) + "." + (tenths % 10);
  }
  function compareToUs(table, channel, brand, ym, cell) {
    if (brand === "malee") return { band: "self" };
    var malee = buildCell(table, channel, "malee", ym);
    if (!cell || cell.status !== "complete" || malee.status !== "complete") {
      return { band: "none", maleeStatus: malee.status, maleeCount: malee.count, maleeSources: malee.sources || [] };
    }
    var floor = gapFloor(table);
    var us = malee.count;
    var them = cell.count;
    if (them - us >= floor && meetsRatio(them, us)) {
      return { band: "them", shade: shadeFor(them, us), ratio: formatRatio(them, us), maleeCount: us, maleeSources: malee.sources || [] };
    }
    if (us - them >= floor && meetsRatio(us, them)) {
      return { band: "us", shade: shadeFor(us, them), ratio: formatRatio(us, them), maleeCount: us, maleeSources: malee.sources || [] };
    }
    return { band: "level", maleeCount: us, maleeSources: malee.sources || [] };
  }
  function buildCell(table, channel, brand, ym) {
    const status = table === "own" ? ownStatus(channel, brand, ym) : publicStatus(channel, brand, ym);
    const official = table === "own";
    if (status === "nodata") {
      return { status: "nodata", count: null, delta: null, sources: [], deltaSources: [] };
    }
    const posts = monthPosts(channel, brand, ym, official);
    const fallback = accountSource(brand, channel, "0 in " + ym + "; the saved collection for this month is " + status);
    const sources = sourcedPosts(posts, fallback);
    if (posts.length && sources.length !== posts.length) {
      return { status: "nodata", count: null, delta: null, sources: [], deltaSources: [] };
    }
    if (!posts.length && !sources.length) {
      return { status: "nodata", count: null, delta: null, sources: [], deltaSources: [] };
    }
    const prevYm = shiftMonth(ym, -1);
    const prevStatus = table === "own" ? ownStatus(channel, brand, prevYm) : publicStatus(channel, brand, prevYm);
    let delta = null;
    let deltaSources = [];
    if (status === "complete" && prevStatus === "complete") {
      const prevPosts = monthPosts(channel, brand, prevYm, official);
      const prevFallback = accountSource(brand, channel, "0 in " + prevYm + "; the saved collection for this month is complete");
      const prevSources = sourcedPosts(prevPosts, prevFallback);
      if (prevPosts.length === prevSources.length || (!prevPosts.length && prevSources.length)) {
        delta = posts.length - prevPosts.length;
        deltaSources = prevSources;
      }
    }
    return { status: status, count: posts.length, delta: delta, sources: sources, deltaSources: deltaSources };
  }
  function channelMonths(table, channel) {
    const end = focusMonth();
    if (state.monthSpan !== "all") return monthSequence(shiftMonth(end, -5), end);
    let first = "";
    let cursor = "2024-01";
    while (cursor <= end) {
      const found = state.data.brands.some(function (brand) {
        const status = table === "own" ? ownStatus(channel, brand.id, cursor) : publicStatus(channel, brand.id, cursor);
        return status !== "nodata";
      });
      if (found && !first) first = cursor;
      cursor = shiftMonth(cursor, 1);
    }
    if (!first) return monthSequence(shiftMonth(end, -5), end);
    return monthSequence(first, end);
  }
  function monthMoves() {
    const current = focusMonth();
    const moves = [];
    state.data.brands.forEach(function (brand) {
      if (brand.id === "malee") return;
      [["own", "facebook"], ["own", "tiktok"], ["own", "x"], ["public", "x"], ["public", "pantip"], ["public", "news"]].forEach(function (pair) {
        const cell = buildCell(pair[0], pair[1], brand.id, current);
        const cmp = compareToUs(pair[0], pair[1], brand.id, current, cell);
        if (cmp.band !== "them" && cmp.band !== "us") return;
        const gap = Math.abs(cell.count - cmp.maleeCount);
        moves.push({
          kind: cmp.band === "them" ? "under" : "ahead",
          table: pair[0],
          channel: pair[1],
          brand: brand.id,
          current: cell.count,
          malee: cmp.maleeCount,
          gap: gap,
          ratio: cmp.ratio,
          shade: cmp.shade,
          rose: cell.delta != null && cell.delta > 0,
          sources: (cell.sources || []).filter(goodSource),
          maleeSources: (cmp.maleeSources || []).filter(goodSource)
        });
      });
    });
    moves.sort(function (a, b) {
      return b.gap - a.gap || a.brand.localeCompare(b.brand) || a.channel.localeCompare(b.channel);
    });
    return moves;
  }
  function latestComparable(table, channel) {
    let cursor = focusMonth();
    let guard = 0;
    while (cursor >= "2024-01" && guard < 36) {
      if (ownOrPublicStatus(table, channel, "malee", cursor) === "complete") return cursor;
      cursor = shiftMonth(cursor, -1);
      guard += 1;
    }
    return "";
  }
  function ownOrPublicStatus(table, channel, brand, ym) {
    return table === "own" ? ownStatus(channel, brand, ym) : publicStatus(channel, brand, ym);
  }
  function numButton(display, sources, className) {
    const good = (sources || []).filter(goodSource);
    if (!good.length) return esc(display);
    return '<button type="button" class="ev metric ' + className + '" data-evidence="' + enc(good) + '">' + esc(display) + "</button>";
  }
  function whenMonth(ym) {
    return '<time class="when" datetime="' + ym + '-01">' + esc(shortMonth(ym)) + "</time>";
  }
  var PLATFORM_ICONS = {
    facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
    tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
    x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
    instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    pantip: "M20 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3v4l5-4h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z",
    news: "M5 3h11a2 2 0 0 1 2 2v14H6a2 2 0 0 0-2 2V5a2 2 0 0 1 2-2zm3 4h7v1.6H8V7zm0 3.2h7v1.6H8v-1.6zM8 14h5v1.6H8V14z"
  };
  function platformIcon(id, label) {
    const path = PLATFORM_ICONS[id];
    if (!path) return "";
    const name = esc(label || id);
    return '<svg class="plat-icon" viewBox="0 0 24 24" role="img" aria-label="' + name + '" focusable="false"><path fill="currentColor" d="' + path + '"/></svg>';
  }
  function channelLabel(table, channel) {
    if (channel === "x") return table === "own" ? t("x_official") : t("x_public");
    return channelName(channel);
  }
  function alertHtml(move) {
    const brand = state.data.brands.find(function (row) { return row.id === move.brand; });
    const channel = channelLabel(move.table, move.channel);
    const month = whenMonth(focusMonth());
    const theirs = numButton(String(move.current), move.sources, "");
    const ours = numButton(String(move.malee), move.maleeSources, "");
    const ratioSources = move.sources.concat(move.maleeSources).filter(goodSource);
    const ratio = move.ratio ? numButton("×" + move.ratio, ratioSources, "") : "";
    let sentence = "";
    if (move.kind === "under" && move.table === "public") {
      sentence = state.lang === "th"
        ? esc(brand.name) + " มีการพูดถึง " + theirs + " บน " + esc(channel) + " เทียบกับเรา " + ours + " ใน " + month + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_under_public"))
        : esc(brand.name) + " got " + theirs + " " + esc(channel) + " mentions vs our " + ours + " in " + month + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_under_public"));
    } else if (move.kind === "under") {
      sentence = state.lang === "th"
        ? esc(brand.name) + " โพสต์ " + theirs + " บน " + esc(channel) + " ใน " + month + " เทียบกับเรา " + ours + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_under_own"))
        : esc(brand.name) + " posted " + theirs + " on " + esc(channel) + " in " + month + " vs our " + ours + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_under_own"));
    } else {
      sentence = state.lang === "th"
        ? "เราโพสต์ " + ours + " บน " + esc(channel) + " ใน " + month + " เทียบกับ " + esc(brand.name) + " " + theirs + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_ahead"))
        : "We posted " + ours + " on " + esc(channel) + " in " + month + " vs " + esc(brand.name) + " " + theirs + (ratio ? " (" + ratio + ")" : "") + ": " + esc(t("alert_ahead"));
    }
    return '<li class="alert-line" data-alert data-kind="' + move.kind + '" data-table="' + move.table + '" data-brand="' + esc(move.brand) + '" data-channel="' + esc(move.channel) + '" data-month="' + focusMonth() + '" data-current="' + move.current + '" data-malee="' + move.malee + '" data-gap="' + move.gap + '" data-ratio="' + esc(move.ratio || "") + '">' +
      brandLogo(brand) + platformIcon(move.channel, channel) + "<p>" + sentence + "</p></li>";
  }
  function alertGroup(title, moves) {
    if (!moves.length) return "<h3>" + esc(title) + "</h3><p>" + esc(t("month_none")) + "</p>";
    const shown = state.alertAll ? moves : moves.slice(0, 5);
    const hidden = state.alertAll ? [] : moves.slice(5);
    let html = "<h3>" + esc(title) + "</h3><ul>" + shown.map(alertHtml).join("") + hidden.map(function (move) {
      return alertHtml(move).replace('class="alert-line"', 'class="alert-line" hidden');
    }).join("") + "</ul>";
    if (moves.length > 5) {
      html += '<button type="button" class="chip" data-alert-more="1">' + esc(state.alertAll ? t("month_show_less") : t("month_show_all")) + "</button>";
    }
    return html;
  }
  function countPhrase(count, sources, label) {
    if (!count) return esc(t("summary_zero")) + " " + esc(label);
    return numButton(String(count), sources, "") + " " + esc(label);
  }
  function monthSummary() {
    const specs = [
      ["own", "facebook", channelName("facebook")],
      ["own", "tiktok", channelName("tiktok")],
      ["own", "x", t("x_official")],
      ["own", "instagram", channelName("instagram")],
      ["public", "x", t("x_public")],
      ["public", "pantip", channelName("pantip")],
      ["public", "news", channelName("news")]
    ];
    const parts = specs.filter(function (spec) { return monthChannelOn(spec[0], spec[1]); }).map(function (spec) {
      const month = latestComparable(spec[0], spec[1]);
      if (!month) return "<span>" + esc(spec[2]) + ": " + esc(t("summary_none")) + "</span>";
      let ahead = 0;
      let behind = 0;
      let aheadSources = [];
      let behindSources = [];
      state.data.brands.forEach(function (brand) {
        if (brand.id === "malee") return;
        const cell = buildCell(spec[0], spec[1], brand.id, month);
        const cmp = compareToUs(spec[0], spec[1], brand.id, month, cell);
        if (cmp.band === "them") {
          ahead += 1;
          aheadSources = aheadSources.concat(cell.sources || []);
        } else if (cmp.band === "us") {
          behind += 1;
          behindSources = behindSources.concat(cell.sources || []);
        }
      });
      return "<span>" + esc(spec[2]) + " " + whenMonth(month) + ": " + countPhrase(ahead, aheadSources, t("summary_ahead")) + ", " + countPhrase(behind, behindSources, t("summary_behind")) + "</span>";
    });
    return '<p class="month-summary">' + parts.join("") + "</p>";
  }
  function monthTable(table, channels) {
    const groups = channels.map(function (channel) {
      return { id: channel.id, label: channel.label, months: channelMonths(table, channel.id) };
    });
    let html = '<div class="month-scroll"><table class="month-table" data-month-table="' + table + '"><thead><tr><th class="brand"></th>';
    groups.forEach(function (group) {
      html += '<th class="group-head" data-group="' + esc(group.id) + '" colspan="' + group.months.length + '">' + platformIcon(group.id, group.label) + esc(group.label) + "</th>";
    });
    html += '</tr><tr><th class="brand"></th>';
    groups.forEach(function (group) {
      group.months.forEach(function (ym) { html += '<th data-col-month="' + ym + '">' + whenMonth(ym) + "</th>"; });
    });
    html += "</tr></thead><tbody>";
    state.data.brands.forEach(function (brand) {
      html += '<tr><th class="brand"><span class="brand-id">' + brandLogo(brand) + "<span>" + esc(brand.name) + (brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</span></span></th>";
      groups.forEach(function (group) {
        const cells = group.months.map(function (ym) { return buildCell(table, group.id, brand.id, ym); });
        cells.forEach(function (cell, index) {
          const ym = group.months[index];
          const cmp = compareToUs(table, group.id, brand.id, ym, cell);
          const bandClass = cmp.band === "them" || cmp.band === "us" ? "vs-" + cmp.band + "-" + cmp.shade : (cmp.band === "level" ? "vs-level" : "");
          const attrs = ' data-month-cell data-table="' + table + '" data-brand="' + esc(brand.id) + '" data-channel="' + esc(group.id) + '" data-month="' + ym + '" data-status="' + cell.status + '" data-count="' + (cell.count == null ? "" : cell.count) + '" data-delta="' + (cell.delta == null ? "" : cell.delta) + '" data-band="' + cmp.band + '" data-shade="' + (cmp.shade || "") + '" data-ratio="' + esc(cmp.ratio || "") + '" data-malee="' + (cmp.maleeCount == null ? "" : cmp.maleeCount) + '"';
          if (cell.status === "nodata") {
            html += '<td class="' + bandClass + '"' + attrs + '><span class="month-empty">' + esc(t("no_data")) + "</span></td>";
            return;
          }
          const shown = (cell.status === "partial" ? "≥" : "") + String(cell.count);
          let delta = "";
          if (cell.delta != null) {
            const cls = cell.delta > 0 ? "up" : (cell.delta < 0 ? "down" : "");
            const arrow = cell.delta > 0 ? "▲ +" : (cell.delta < 0 ? "▼ −" : "");
            delta = numButton(arrow + Math.abs(cell.delta), cell.deltaSources, "month-delta " + cls);
          }
          const partial = cell.status === "partial" ? '<span class="month-partial">' + esc(t("month_partial")) + "</span>" : "";
          let versus = "";
          if ((cmp.band === "them" || cmp.band === "us") && cmp.ratio) {
            versus = numButton((cmp.band === "them" ? "▲ ×" : "▼ ×") + cmp.ratio + " " + t("vs_us"), (cell.sources || []).concat(cmp.maleeSources || []), "month-vs");
          } else if (cmp.band === "them" && cmp.maleeCount === 0) {
            versus = numButton("▲ " + t("malee_zero"), cmp.maleeSources, "month-vs");
          } else if (cmp.band === "us" && cell.count === 0) {
            versus = numButton("▼ " + t("they_zero"), cell.sources, "month-vs");
          } else if (cmp.maleeStatus === "nodata") {
            versus = '<span class="month-note">' + esc(t("no_compare")) + "</span>";
          }
          html += '<td class="' + bandClass + '"' + attrs + ">" + numButton(shown, cell.sources, "month-n") + delta + versus + partial + "</td>";
        });
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    return html;
  }
  function monthChannelOn(table, channel) {
    const id = state.monthChannel || "all";
    if (id === "all") return true;
    const selected = {
      facebook: ["own", "facebook"],
      tiktok: ["own", "tiktok"],
      "x-own": ["own", "x"],
      instagram: ["own", "instagram"],
      "x-public": ["public", "x"],
      pantip: ["public", "pantip"],
      news: ["public", "news"]
    }[id];
    return !!selected && selected[0] === table && selected[1] === channel;
  }
  function monthFilterChips() {
    const filters = [
      ["all", t("all"), ""],
      ["facebook", channelName("facebook"), "facebook"],
      ["tiktok", channelName("tiktok"), "tiktok"],
      ["x-own", t("filter_x_own"), "x"],
      ["instagram", channelName("instagram"), "instagram"],
      ["x-public", t("x_public"), "x"],
      ["pantip", channelName("pantip"), "pantip"],
      ["news", channelName("news"), "news"]
    ];
    return '<div class="chips month-filters" role="group" aria-label="' + esc(t("month_filter")) + '">' + filters.map(function (filter) {
      const on = (state.monthChannel || "all") === filter[0];
      return '<button type="button" class="chip' + (on ? " on" : "") + '" data-month-channel="' + filter[0] + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        (filter[2] ? platformIcon(filter[2], filter[1]) : "") + esc(filter[1]) + "</button>";
    }).join("") + "</div>";
  }
  function scoreMonthList() {
    var end = focusMonth();
    return monthSequence(shiftMonth(end, -5), end);
  }
  function activeScoreMonth() {
    if (!state.scoreMonth || state.scoreMonth === "all") return "all";
    var months = scoreMonthList();
    if (months.indexOf(state.scoreMonth) !== -1) return state.scoreMonth;
    return "all";
  }
  function monthSeries(table, channel, brandId) {
    return scoreMonthList().map(function (ym) {
      return { ym: ym, cell: buildCell(table, channel, brandId, ym) };
    });
  }
  function rollup(series) {
    var sum = 0;
    var any = false;
    var partial = false;
    series.forEach(function (row) {
      if (!row.cell || row.cell.count == null || row.cell.status === "nodata") return;
      sum += row.cell.count;
      any = true;
      if (row.cell.status === "partial") partial = true;
    });
    return { count: any ? sum : null, status: any ? (partial ? "partial" : "complete") : "nodata", partial: partial };
  }
  function rivalTotals(table, channel) {
    var rows = [];
    state.data.brands.forEach(function (brand) {
      if (brand.us) return;
      var rolled = rollup(monthSeries(table, channel, brand.id));
      if (rolled.count == null) return;
      rows.push({ id: brand.id, name: brand.name, count: rolled.count, status: rolled.status });
    });
    if (!rows.length) return { avg: null, n: 0, partial: false, rows: [] };
    var sum = 0;
    var partial = false;
    rows.forEach(function (row) {
      sum += row.count;
      if (row.status === "partial") partial = true;
    });
    rows.sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
    return { avg: sum / rows.length, n: rows.length, partial: partial, rows: rows };
  }
  function rivalStats(table, channel, ym) {
    var rows = [];
    state.data.brands.forEach(function (brand) {
      if (brand.us) return;
      var cell = buildCell(table, channel, brand.id, ym);
      if (!cell || cell.count == null || cell.status === "nodata") return;
      rows.push({ id: brand.id, name: brand.name, count: cell.count, status: cell.status });
    });
    if (!rows.length) return { avg: null, n: 0, partial: false, rows: [] };
    var sum = 0;
    var partial = false;
    rows.forEach(function (row) {
      sum += row.count;
      if (row.status === "partial") partial = true;
    });
    rows.sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
    return { avg: sum / rows.length, n: rows.length, partial: partial, rows: rows };
  }
  function heatStatsSum(stats) {
    var sum = 0;
    ((stats && stats.rows) || []).forEach(function (row) { sum += row.count; });
    return sum;
  }
  function heatTone(table, count, status, stats) {
    if (status !== "complete" || count == null || !stats || !stats.n || !(stats.avg > 0)) return "";
    var sum = heatStatsSum(stats);
    var n = stats.n;
    if (!(sum > 0) || !(n > 0)) return "";
    var floor = gapFloor(table);
    if (Math.abs(count * n - sum) < floor * n) return "";
    if (count * n > sum) {
      if (count * COMPARE.ratioDen * n < sum * COMPARE.ratioNum) return "";
      return "above";
    }
    if (count * n < sum) {
      if (count > 0 && sum * COMPARE.ratioDen < count * COMPARE.ratioNum * n) return "";
      return "below";
    }
    return "";
  }
  function fillCutoff(key) {
    return t(key)
      .replace(/\{ratio\}/g, formatRatio(COMPARE.ratioNum, COMPARE.ratioDen))
      .replace(/\{posts\}/g, String(COMPARE.gapOwn))
      .replace(/\{mentions\}/g, String(COMPARE.gapPublic));
  }
  function attachRollupSources(series, cell) {
    var sources = [];
    var missing = false;
    series.forEach(function (row) {
      if (!row.cell || row.cell.count == null || row.cell.status === "nodata") return;
      var good = (row.cell.sources || []).filter(goodSource);
      if (!good.length) missing = true;
      good.forEach(function (source) { sources.push(source); });
    });
    if (missing || !sources.length) return { status: "nodata", count: null, sources: [] };
    return { status: cell.status, count: cell.count, sources: sources };
  }
  function heatAttrs(table, cell, stats, us) {
    var status = cell && cell.status ? cell.status : "nodata";
    var count = cell && cell.count != null ? String(cell.count) : "";
    var n = stats && stats.n ? stats.n : 0;
    var sum = n ? String(heatStatsSum(stats)) : "";
    return ' data-heat-cell data-status="' + esc(status) + '" data-count="' + esc(count) + '" data-sum="' + esc(sum) + '" data-n="' + n + '" data-us="' + (us ? "1" : "0") + '" data-table="' + esc(table) + '"';
  }
  function heatDash(table, cell, stats, us) {
    return '<td' + heatAttrs(table, cell, stats, us) + '><span class="heat-dash">' + esc(t("no_data_dash")) + "</span></td>";
  }
  function heatCell(table, channel, brand, ym) {
    var series = monthSeries(table, channel, brand.id);
    var cell = ym === "all" ? rollup(series) : buildCell(table, channel, brand.id, ym);
    if (ym === "all" && cell && cell.count != null && cell.status !== "nodata") cell = attachRollupSources(series, cell);
    var stats = ym === "all" ? rivalTotals(table, channel) : rivalStats(table, channel, ym);
    if (!cell || cell.status === "nodata" || cell.count == null) return heatDash(table, { status: "nodata", count: null }, stats, brand.us);
    var shown = (cell.status === "partial" ? "≥" : "") + String(cell.count);
    var number = numButton(shown, cell.sources, "heat-num");
    if (number === esc(shown)) return heatDash(table, { status: "nodata", count: null }, stats, brand.us);
    var tone = brand.us ? heatTone(table, cell.count, cell.status, stats) : "";
    var cls = tone === "above" ? "heat-above" : (tone === "below" ? "heat-below" : "");
    var flag = "";
    if (brand.us && stats && stats.avg != null && (cell.status === "partial" || stats.partial)) {
      flag = ' <span class="unverified">' + esc(t("unverified")) + "</span>";
    }
    var mini = "";
    if (ym === "all") {
      mini = '<span class="mini">' + series.map(function (row) {
        if (!row.cell || row.cell.count == null || row.cell.status === "nodata") return esc(t("no_data_dash"));
        var bit = (row.cell.status === "partial" ? "≥" : "") + String(row.cell.count);
        var btn = numButton(bit, row.cell.sources, "heat-num");
        return btn === esc(bit) ? esc(t("no_data_dash")) : btn;
      }).join(" · ") + "</span>";
    }
    return '<td class="' + cls + '"' + heatAttrs(table, cell, stats, brand.us) + ">" + number + flag + mini + "</td>";
  }
  function heatTable(table, channels, ym) {
    var brands = state.data.brands.slice().sort(function (a, b) { return (a.us ? 0 : 1) - (b.us ? 0 : 1); });
    var gap = gapFloor(table);
    var html = '<div class="table-scroll"><table class="month-table" data-heat-table="' + esc(table) + '" data-ratio-num="' + COMPARE.ratioNum + '" data-ratio-den="' + COMPARE.ratioDen + '" data-gap="' + gap + '"><thead><tr><th>' + esc(t("brand")) + "</th>";
    channels.forEach(function (channel) {
      html += "<th>" + platformIcon(channel.id, channel.label) + esc(channel.label) + "</th>";
    });
    html += "</tr></thead><tbody>";
    brands.forEach(function (brand) {
      html += "<tr><th>" + brandLogo(brand) + esc(brand.name) + (brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</th>";
      channels.forEach(function (channel) { html += heatCell(table, channel.id, brand, ym); });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    return html;
  }
  function heatLegend() {
    return '<p class="legend-note heat-legend"><span class="heat-swatch above">' + esc(t("legend_malee_above")) + '</span><span class="heat-swatch below">' + esc(t("legend_malee_below")) + '</span><span>' + esc(t("legend_plain")) + '</span><span>' + esc(t("no_data_dash")) + " " + esc(t("legend_dash")) + "</span></p>" +
      '<p class="hint heat-legend">' + esc(fillCutoff("legend_cutoff")) + "</p>";
  }
  function monthSection() {
    var ym = activeScoreMonth();
    var months = scoreMonthList();
    var options = '<option value="all"' + (ym === "all" ? " selected" : "") + ">" + esc(t("all_months")) + "</option>" + months.map(function (month) {
      return '<option value="' + esc(month) + '"' + (month === ym ? " selected" : "") + ">" + esc(monthLabel(month)) + "</option>";
    }).join("");
    var ownChannels = [
      { id: "facebook", label: channelName("facebook") },
      { id: "tiktok", label: channelName("tiktok") },
      { id: "x", label: t("x_official") },
      { id: "instagram", label: channelName("instagram") }
    ];
    return '<div id="month-board">' +
      '<label class="fblock"><span class="k">' + esc(t("month_pick")) + '</span><select id="score-month">' + options + "</select></label>" +
      '<details class="num-fold"><summary class="toggle" aria-expanded="false">' + esc(t("show_numbers")) + "</summary>" +
      "<h3>" + esc(t("month_own")) + "</h3>" +
      '<p class="hint">' + esc(t("window_caption").replace("{w}", ym === "all" ? t("all_months") : monthLabel(ym))) + "</p>" +
      heatTable("own", ownChannels, ym) +
      '<p class="hint">' + esc(t("heat_hint")) + "</p>" +
      heatLegend() +
      "</details></div>";
  }
  function publicNumbersHtml() {
    var ym = activeScoreMonth();
    var publicChannels = [
      { id: "x", label: t("x_public") },
      { id: "pantip", label: channelName("pantip") },
      { id: "news", label: channelName("news") }
    ];
    return '<details class="num-fold"><summary class="toggle" aria-expanded="false">' + esc(t("show_numbers")) + "</summary>" +
      "<h3>" + esc(t("month_public")) + "</h3>" +
      '<p class="hint">' + esc(t("window_caption").replace("{w}", ym === "all" ? t("all_months") : monthLabel(ym))) + "</p>" +
      heatTable("public", publicChannels, ym) +
      '<p class="hint">' + esc(t("heat_hint")) + "</p>" +
      heatLegend() +
      "</details>";
  }
  function collectingLine() {
    const n = ((state.data.history || {}).snapshots || []).length;
    return t("collecting").replace("{n}", String(n));
  }
  function spanLabel(span) {
    if (span === "all") return esc(t("window_all"));
    const months = '<span class="formula">12</span> ' + esc(t("trend_span_months"));
    if (state.lang === "th") return months;
    return esc(t("trend_span_last")) + " " + months;
  }
  function ownNote() {
    const channels = trendChannels();
    if (channels.length === 1 && channels[0] === "facebook") return t("trend_own_fb");
    if (channels.length === 1 && channels[0] === "tiktok") return t("trend_own_tt");
    return t("trend_own_note");
  }
  function renderTrends() {
    const root = document.getElementById("trends");
    if (!root) return;
    clearTrendCharts();
    const channel = trendChannels().length === 1 ? trendChannels()[0] : "all";
    const chips = [["all", t("all")], ["facebook", channelName("facebook")], ["tiktok", channelName("tiktok")]].map(function (pair) {
      const on = channel === pair[0] ? " on" : "";
      return '<button type="button" class="chip' + on + '" data-trend-channel="' + esc(pair[0]) + '">' + esc(pair[1]) + "</button>";
    }).join("");
    const span = state.trendSpan === "recent" ? "recent" : "all";
    const spanChips = [["recent", spanLabel("recent")], ["all", spanLabel("all")]].map(function (pair) {
      const on = span === pair[0] ? " on" : "";
      return '<button type="button" class="chip' + on + '" data-trend-span="' + pair[0] + '">' + pair[1] + "</button>";
    }).join("");
    root.innerHTML = "<h2>" + esc(t("trend_title")) + "</h2>" +
      '<p class="formula">' + esc(t("trend_layout")) + "</p>" +
      '<article class="card trend-card" id="score-sentiment"><h3>' + esc(t("trend_sentiment")) + "</h3>" +
      '<p class="formula">' + esc(collectingLine()) + "</p>" +
      '<p class="scale-note">' + esc(t("scale_shared")) + ", 0–100</p>" +
      '<div class="cv"><canvas id="trend-sentiment"></canvas></div></article>' +
      '<section id="posting-activity"><h2>' + esc(t("posting_activity")) + "</h2>" +
      '<article class="card trend-card" id="weekly-posts"><h3>' + esc(t("trend_posts")) + "</h3>" +
      '<p class="hint">' + esc(ownNote()) + "</p>" +
      '<div class="chips">' + chips + "</div>" +
      '<div class="chips">' + spanChips + "</div>" +
      '<p class="formula">' + esc(collectingLine()) + "</p>" +
      '<div id="trend-posts-host" class="multiples"></div>' +
      '<div id="trend-range"></div>' +
      '<button type="button" class="toggle" data-trend-numbers="1" aria-expanded="' + (state.trendNumbers ? "true" : "false") + '"><span class="chev" aria-hidden="true"></span>' + esc(state.trendNumbers ? t("hide_numbers") : t("show_numbers")) + "</button>" +
      '<div id="trend-numbers"' + (state.trendNumbers ? "" : " hidden") + "></div></article>" +
      monthSection() + "</section>";
  }
  function shadeEmptyPlugin(drawMarker) {
    return {
      id: "shadeEmpty",
      beforeDatasetsDraw: function (chart) {
        const area = chart.chartArea;
        const scale = chart.scales.x;
        if (!area || !scale) return;
        const labels = chart.data.labels || [];
        const ctx = chart.ctx;
        labels.forEach(function (_label, index) {
          const empty = chart.data.datasets.every(function (dataset) {
            const point = dataset.meta && dataset.meta[index];
            if (point && point.count != null) return false;
            return dataset.data[index] == null;
          });
          if (!empty) return;
          const x = scale.getPixelForTick(index);
          const next = index + 1 < labels.length ? scale.getPixelForTick(index + 1) : x + (x - scale.getPixelForTick(Math.max(0, index - 1)));
          const prev = index > 0 ? scale.getPixelForTick(index - 1) : x - (next - x);
          const left = (prev + x) / 2;
          const right = (x + next) / 2;
          const width = Math.max(1, right - left);
          ctx.save();
          ctx.fillStyle = "rgba(27, 36, 30, 0.045)";
          ctx.fillRect(left, area.top, width, area.bottom - area.top);
          if (drawMarker && width >= 10) {
            ctx.beginPath();
            ctx.setLineDash([2, 3]);
            ctx.strokeStyle = "rgba(91, 103, 95, 0.7)";
            ctx.lineWidth = 1.5;
            ctx.arc(x, (area.top + area.bottom) / 2, 4, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        });
      }
    };
  }
  function drawTrendCharts() {
    clearTrendCharts();
    if (typeof Chart === "undefined") return;
    const sentimentCanvas = document.getElementById("trend-sentiment");
    const postsHost = document.getElementById("trend-posts-host");
    if (!sentimentCanvas || !postsHost) return;
    const mode = activeMode();
    const modeKey = mode === "without" ? "without_presenter" : "with_presenter";
    const months = trendMonths();
    const brands = selectedBrands();
    const sentimentSeries = {};
    const sentimentMeta = {};
    brands.forEach(function (brand) {
      sentimentSeries[brand.id] = [];
      sentimentMeta[brand.id] = [];
      months.forEach(function (month) {
        const windowName = windowForMonth(month);
        const rows = windowName ? windowRows(mode, windowName).filter(function (item) { return item.brand === brand.id; }) : [];
        const health = healthOf(rows);
        if (!health.n || health.score == null) {
          sentimentSeries[brand.id].push(null);
          sentimentMeta[brand.id].push({ month: month, score: null, n: 0, low: false, sources: [] });
          return;
        }
        const sources = scoreSources(health.rows);
        sentimentSeries[brand.id].push(sources.length === health.n ? health.score : null);
        sentimentMeta[brand.id].push({
          month: month,
          score: sources.length === health.n ? health.score : null,
          n: health.n,
          low: health.n < LOW_N,
          sources: sources
        });
      });
    });
    const sentimentChart = new Chart(sentimentCanvas, {
      type: "line",
      plugins: [shadeEmptyPlugin(true)],
      data: {
        labels: months.map(monthLabel),
        datasets: brands.map(function (brand) {
          const color = brand.color || "#0c7a43";
          return {
            label: brand.name,
            data: sentimentSeries[brand.id],
            meta: sentimentMeta[brand.id],
            borderColor: color,
            backgroundColor: color,
            borderWidth: brand.us ? 3 : 1.5,
            spanGaps: false,
            tension: 0,
            pointRadius: function (ctx) {
              const point = sentimentMeta[brand.id][ctx.dataIndex];
              return point && point.score != null ? (point.low ? 6 : 4) : 0;
            },
            pointHoverRadius: 7,
            pointBackgroundColor: function (ctx) {
              const point = sentimentMeta[brand.id][ctx.dataIndex];
              if (!point || point.score == null) return "transparent";
              return point.low ? "#fff" : color;
            },
            pointBorderColor: color,
            pointBorderWidth: 2
          };
        })
      },
      options: trendOptions(function (ctx) {
        const point = ctx.dataset.meta[ctx.dataIndex];
        if (!point || point.score == null) return t("no_data_yet");
        return ctx.dataset.label + ": " + point.score + (point.low ? " (" + t("indicative") + ")" : "") + " · n " + point.n;
      }, function (event, elements, chart) {
        if (!elements.length) return;
        const el = elements[0];
        const point = chart.data.datasets[el.datasetIndex].meta[el.index];
        const native = event.native || event;
        if (point && point.sources && point.sources.length) openSourcesAt(point.sources, native.clientX, native.clientY);
      }, false, months, "month")
    });
    const channels = trendChannels();
    const span = state.trendSpan === "recent" ? "recent" : "all";
    const ownPostsAll = [];
    brands.forEach(function (brand) { postsFor(brand.id, channels).forEach(function (item) { ownPostsAll.push(item); }); });
    const ownWeeks = axisWeeks(ownPostsAll, span);
    const owned = postSeries(brands, channels, ownWeeks);
    sentimentChart.options.scales.y.max = 100;
    sentimentChart.options.scales.y.title = { display: true, text: t("scale_shared") + ", 0–100", color: "#1A1814", font: { size: 14 } };
    sentimentChart.update();
    postsHost.innerHTML = "";
    const postCharts = brands.map(function (brand) {
      const values = (owned.series[brand.id] || []).filter(function (value) { return value != null; });
      const max = values.length ? Math.max.apply(null, values) : 0;
      const card = document.createElement("article");
      card.innerHTML = "<h3>" + brandLogo(brand) + esc(brand.name) + (brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</h3>" +
        '<p class="scale-note">' + esc(t("scale_own").replace("{n}", String(max))) + "</p>" +
        '<div class="cv"><canvas></canvas></div>';
      postsHost.appendChild(card);
      const chart = mountBars(card.querySelector("canvas"), ownWeeks, [brand], owned.series, owned.meta);
      chart.options.scales.y.max = max > 0 ? max : 1;
      chart.options.plugins.legend.display = false;
      chart.update();
      return chart;
    });
    state.trendCharts = [sentimentChart].concat(postCharts);
    fillTrendCaption(document.getElementById("trend-range"), ownWeeks, channels, brands);
    renderWeekNumbers(ownWeeks, brands, owned.series, owned.meta);
    const history = state.data.history || {};
    window.__trendAudit = {
      mode: modeKey,
      months: months,
      sentiment: sentimentSeries,
      sentimentMeta: sentimentMeta,
      ownWeeks: ownWeeks,
      ownPosts: owned.series,
      ownMeta: owned.meta,
      ownRanges: owned.ranges,
      ownChannels: channels,
      channel: channels.length === 1 ? channels[0] : "all",
      span: span,
      historyMonths: ((history.snapshots) || []).map(function (row) { return row.month; })
    };
  }
  function fillTrendCaption(root, weeks, channels, brands) {
    if (!root || !weeks.length) return;
    const lines = ['<p class="hint">' + esc(t("trend_axis")) + " " + when(weeks[0]) + " – " + when(weeks[weeks.length - 1]) + ".</p>"];
    channels.forEach(function (channel) {
      const posts = [];
      brands.forEach(function (brand) { postsFor(brand.id, [channel]).forEach(function (item) { posts.push(item); }); });
      const drawn = posts.filter(function (item) {
        const week = weekMonday(item.date);
        return week && week >= weeks[0] && week <= weeks[weeks.length - 1];
      }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      const name = channel === "x" ? "X" : channelName(channel);
      if (!drawn.length) {
        lines.push('<p class="hint">' + esc(name) + ": " + esc(t("no_data_yet")) + "</p>");
        return;
      }
      const ends = [drawn[0], drawn[drawn.length - 1]].map(function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: item.date };
      }).filter(goodSource);
      lines.push('<p class="hint">' + esc(name) + ": " + when(drawn[0].date) + " – " + when(drawn[drawn.length - 1].date) +
        (ends.length ? " " + sourcesLink(ends) : "") +
        "</p>");
    });
    root.innerHTML = lines.join("");
  }
  function mountBars(canvas, weeks, brands, series, meta) {
    return new Chart(canvas, {
      type: "bar",
      plugins: [shadeEmptyPlugin(false)],
      data: {
        labels: weeks,
        datasets: brands.map(function (brand) {
          const color = brand.color || "#0c7a43";
          return {
            label: brand.name,
            data: series[brand.id].map(function (value) { return value ? value : null; }),
            meta: meta[brand.id],
            backgroundColor: color,
            borderWidth: 0,
            maxBarThickness: 28,
            barPercentage: 1,
            categoryPercentage: 0.98
          };
        }).concat(brands.map(function (brand) {
          return {
            type: "line",
            label: brand.name,
            data: series[brand.id].map(function (value) { return value === 0 ? 0 : null; }),
            meta: meta[brand.id],
            showLine: false,
            pointRadius: 0,
            pointHoverRadius: 0,
            pointHitRadius: 6,
            borderWidth: 0,
            pointBorderWidth: 0
          };
        }))
      },
      options: (function () {
        const options = trendOptions(function (ctx) {
          const point = ctx.dataset.meta[ctx.dataIndex];
          if (!point || point.count == null) return ctx.dataset.label + ": " + t("no_data_yet");
          if (point.count === 0) return ctx.dataset.label + ": " + t("trend_zero");
          return ctx.dataset.label + ": " + point.count;
        }, function (event, elements, chart) {
          if (!elements.length) return;
          const el = elements[0];
          const point = chart.data.datasets[el.datasetIndex].meta[el.index];
          const native = event.native || event;
          if (point && point.sources && point.sources.length) openSourcesAt(point.sources, native.clientX, native.clientY);
        }, false, weeks, "week");
        options.plugins.tooltip.callbacks.title = function (items) {
          if (!items.length) return "";
          return weekTick(weeks[items[0].dataIndex]);
        };
        options.interaction = { mode: "index", intersect: false };
        options.plugins.tooltip.filter = function (item) {
          const dataset = item.chart.data.datasets[item.datasetIndex];
          const point = dataset.meta[item.dataIndex];
          if (!point) return false;
          if (dataset.showLine === false) return point.count === 0;
          return point.count > 0;
        };
        return options;
      })()
    });
  }
  function phoneTickIndexes(labels, kind) {
    const marks = [];
    (labels || []).forEach(function (raw, index) {
      if (kind === "month") {
        if (isQuarterMonth(raw) || index === labels.length - 1) marks.push(index);
      } else if (quarterWeekLabel(raw)) marks.push(index);
    });
    const max = 5;
    if (marks.length <= max) return marks;
    const picked = [];
    for (let i = 0; i < max; i += 1) picked.push(marks[Math.round(i * (marks.length - 1) / (max - 1))]);
    return picked.filter(function (index, at, all) { return all.indexOf(index) === at; });
  }
  function isTouchClick(event) {
    var native = event && event.native ? event.native : event;
    if (!native) return false;
    if (native.pointerType === "touch") return true;
    return !!(native.sourceCapabilities && native.sourceCapabilities.firesTouchEvents);
  }
  function registerChartTips() {
    if (typeof Chart === "undefined" || window.__tipKeys) return;
    window.__tipKeys = true;
    Chart.register({
      id: "tipKeys",
      afterInit: function (chart) {
        var canvas = chart.canvas;
        if (!canvas || canvas.dataset.tipKeys) return;
        canvas.dataset.tipKeys = "1";
        canvas.tabIndex = 0;
        canvas.setAttribute("aria-label", t("chart_tip"));
        canvas.addEventListener("keydown", function (event) {
          var step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
          if (!step && event.key !== "Home" && event.key !== "End") return;
          var points = [];
          chart.data.datasets.forEach(function (dataset, datasetIndex) {
            (dataset.data || []).forEach(function (value, index) {
              if (value == null) return;
              points.push({ datasetIndex: datasetIndex, index: index });
            });
          });
          if (!points.length) return;
          event.preventDefault();
          var at = event.key === "End" ? points.length - 1 : event.key === "Home" ? 0 : ((chart.$focus || 0) + step + points.length) % points.length;
          chart.$focus = at;
          chart.setActiveElements([points[at]]);
          if (chart.tooltip) chart.tooltip.setActiveElements([points[at]], { x: 0, y: 0 });
          chart.update();
        });
      }
    });
  }
  function trendOptions(labelFor, onClick, stacked, labels, kind) {
    registerChartTips();
    const phone = window.matchMedia("(max-width: 900px)").matches;
    const shown = phone ? phoneTickIndexes(labels, kind) : null;
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      spanGaps: false,
      interaction: { mode: "nearest", intersect: false },
      onClick: function (event, elements, chart) {
        if (isTouchClick(event) && elements && elements.length) {
          var key = elements[0].datasetIndex + ":" + elements[0].index;
          if (chart.$tap !== key) {
            chart.$tap = key;
            return;
          }
        }
        chart.$tap = "";
        if (typeof onClick === "function") onClick(event, elements, chart);
      },
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            filter: function (item, data) { return data.datasets[item.datasetIndex].showLine !== false; }
          }
        },
        tooltip: {
          enabled: true,
          displayColors: false,
          padding: 6,
          caretSize: 4,
          cornerRadius: 0,
          backgroundColor: "#1A1814",
          titleColor: "#F6F4EF",
          bodyColor: "#F6F4EF",
          titleFont: { size: 14 },
          bodyFont: { size: 14 },
          callbacks: { label: labelFor }
        }
      },
      scales: {
        x: {
          stacked: !!stacked,
          ticks: {
            maxRotation: 0,
            autoSkip: !phone,
            maxTicksLimit: phone ? undefined : 8,
            font: { size: phone ? 11 : 12 },
            callback: function (value, index) {
              const raw = (labels || [])[index];
              if (!raw) return "";
              if (!phone) return kind === "month" ? monthLabel(raw) : weekTick(raw);
              if (shown.indexOf(index) === -1) return "";
              if (kind === "month") return shortMonth(raw);
              return quarterWeekLabel(raw) || shortMonth(String(raw).slice(0, 7));
            }
          }
        },
        y: { beginAtZero: true, ticks: { precision: 0 } }
      }
    };
  }
  function drawSentimentCharts() {
    const host = document.getElementById("sent-charts");
    if (!host || typeof Chart === "undefined") return;
    clearCharts();
    host.innerHTML = "";
    const mode = activeMode();
    const current = windowRows(mode, "current");
    const previous = windowRows(mode, "previous");
    const brands = selectedBrands();
    function card(title) {
      const el = document.createElement("div");
      el.className = "card";
      el.innerHTML = "<h3>" + esc(title) + "</h3><div class=\"cv\"><canvas></canvas></div>";
      host.appendChild(el);
      return el.querySelector("canvas");
    }
    const weeks = [];
    current.concat(previous).forEach(function (item) { if (item.week && weeks.indexOf(item.week) === -1) weeks.push(item.week); });
    weeks.sort();
    var timeCanvas = card(t("chart_time"));
    state.charts.push(new Chart(timeCanvas, {
      type: "line",
      data: {
        labels: weeks.map(function (week) { return fmtDate(week); }),
        datasets: [
          { label: t("window_current"), borderColor: "#1A1814", backgroundColor: "#1A1814", data: weeks.map(function (week) { return current.filter(function (item) { return item.week === week; }).length; }) },
          { label: t("window_previous"), borderColor: "#5C5854", backgroundColor: "#5C5854", data: weeks.map(function (week) { return previous.filter(function (item) { return item.week === week; }).length; }) }
        ]
      },
      options: chartOpts(true)
    }));
    timeCanvas.closest(".card").insertAdjacentHTML("beforeend", publicNumbersHtml());
    const topicIds = [];
    const negNow = current.filter(function (item) { return item.label.sentiment === "negative" || item.label.sentiment === "mixed"; });
    negNow.forEach(function (item) { (item.label.topics || []).forEach(function (tag) { if (topicIds.indexOf(tag) === -1) topicIds.push(tag); }); });
    state.charts.push(new Chart(card(t("chart_topics")), {
      type: "bar",
      data: {
        labels: topicIds.map(topicName),
        datasets: brands.map(function (brand) {
          return {
            label: brand.name,
            backgroundColor: brand.color,
            borderColor: "#1A1814",
            borderWidth: brand.us ? 2 : 1,
            data: topicIds.map(function (tag) { return negNow.filter(function (item) { return item.brand === brand.id && (item.label.topics || []).indexOf(tag) !== -1; }).length; })
          };
        })
      },
      options: chartOpts(true)
    }));
  }
  function chartOpts(legend) {
    registerChartTips();
    return { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: legend, position: "bottom" }, tooltip: { enabled: true, displayColors: false, padding: 6, caretSize: 4, cornerRadius: 0, backgroundColor: "#1A1814", titleColor: "#F6F4EF", bodyColor: "#F6F4EF", callbacks: { label: function (item) { return item.dataset.label + ": " + item.parsed.y; } } } }, scales: { x: { ticks: { maxRotation: 0, autoSkip: true } }, y: { beginAtZero: true, ticks: { precision: 0 } } } };
  }
  function renderFeed() {
    const root = document.getElementById("competitor-feed");
    if (root) root.innerHTML = "";
  }
  function feedPosts() {
    return state.data.items.filter(function (item) {
      if (item.kind !== "post") return false;
      if (item.channel !== "facebook" && item.channel !== "tiktok" && item.channel !== "x") return false;
      if (!state.brands.has(item.brand)) return false;
      if (state.feedBrand !== "all" && item.brand !== state.feedBrand) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (state.feedPlat !== "all" && item.channel !== state.feedPlat) return false;
      if (state.feedWindow !== "all" && (item.window || "") !== state.feedWindow) return false;
      var bounds = contentBounds();
      if (!dateIn(item.date, bounds.start, bounds.end)) return false;
      if (item.channel === "x" && !item.official) return state.feedPublic && !!item.mention_keep;
      return true;
    });
  }
  function feedChips() {
    function chip(attr, value, label, on) {
      return '<button type="button" class="chip' + (on ? " on" : "") + '" data-' + attr + '="' + esc(value) + '">' + esc(label) + "</button>";
    }
    let html = '<div class="chips">';
    html += chip("feed-window", "current", t("window_current"), state.feedWindow === "current");
    html += chip("feed-window", "previous", t("window_previous"), state.feedWindow === "previous");
    html += chip("feed-window", "all", t("window_all"), state.feedWindow === "all");
    const win = (state.data.meta.windows || {})[state.feedWindow];
    if (win) html += '<span class="hint">' + when(win.start) + " – " + when(win.end) + "</span>";
    return html + "</div>";
  }
  function feedCard(item, compact) {
    const eng = engagementOf(item);
    const fmt = formatLabel(item.format);
    const play = item.format === "video" ? '<span class="play" aria-hidden="true"></span>' : "";
    const img = item.image
      ? '<img src="' + esc(item.image) + '" alt="">'
      : "";
    const cap = item.title || "";
    const long = cap.length > 140;
    const open = state.openCaps[item.id];
    const counts = countBits(item);
    const media = item.image
      ? '<a class="fmedia" href="' + esc(item.url) + '" target="_blank" rel="noopener">' + img + play + "</a>"
      : '<a class="fmedia text-card" href="' + esc(item.url) + '" target="_blank" rel="noopener">' + (cap ? quote(cap, itemSources(item)) : esc(t("no_data"))) + "</a>";
    return '<article class="fcard">' +
      media +
      '<div class="fbody"><div class="post-top"><strong>' + esc(brandName(item.brand)) + "</strong>" + whenShort(item.date) +
      "<span>" + esc(channelName(item.channel)) + "</span>" + (fmt ? '<span class="pill">' + esc(fmt) + "</span>" : "") + "</div>" +
      (cap ? '<div class="cap' + (open || !long ? "" : " clamp") + '">' + quote(cap, itemSources(item)) + "</div>" : "") +
      (long ? '<button type="button" class="ghost" data-more="' + esc(item.id) + '">' + esc(open ? t("less") : t("more")) + "</button>" : "") +
      (counts ? '<div class="mrow">' + counts + "</div>" : '<p>' + nodata() + "</p>") +
      (eng ? '<p class="pair"><span class="k">' + esc(t("eng_score")) + "</span> " + metric(eng) + "</p>" : "") +
      '<p><a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a></p></div></article>";
  }
  function medianOf(nums) {
    var list = nums.filter(function (n) { return n != null && isFinite(n); }).sort(function (a, b) { return a - b; });
    if (!list.length) return null;
    var mid = Math.floor(list.length / 2);
    return list.length % 2 ? list[mid] : (list[mid - 1] + list[mid]) / 2;
  }
  function metricNumber(item, keys) {
    var metrics = item.metrics || {};
    for (var i = 0; i < keys.length; i++) {
      var n = numMetric(metrics[keys[i]]);
      if (n != null) return n;
    }
    return null;
  }
  function shownMetric(item, key) {
    var entry = item.metrics && item.metrics[key];
    if (!entry || numMetric(entry) == null && !(entry.display && String(entry.display).trim())) return "–";
    if (numMetric(entry) == null) return localizeUnits(entry.display);
    return String(numMetric(entry));
  }
  function commentsOn(item) {
    var url = item.url || "";
    if (!url) return [];
    return state.data.items.filter(function (row) {
      return row.kind === "comment" && row.url && row.url.indexOf(url) === 0;
    });
  }
  function timesPhrase(value, median, n, metricName, platform) {
    if (value == null) return "–";
    if (n < 5) return t("median_low").replace("{n}", String(n));
    if (median == null || median === 0) return "–";
    var x = Math.round((value / median) * 10) / 10;
    return t("median_line").replace("{x}", String(x)).replace("{metric}", metricName).replace("{platform}", platform).replace("{n}", String(n));
  }
  function postPanel(item, peers, platformPosts) {
    var platform = channelName(item.channel);
    var views = metricNumber(item, ["views", "impressions"]);
    var likes = metricNumber(item, ["likes", "reactions"]);
    var viewPeers = peers.map(function (row) { return metricNumber(row, ["views", "impressions"]); }).filter(function (n) { return n != null; });
    var likePeers = peers.map(function (row) { return metricNumber(row, ["likes", "reactions"]); }).filter(function (n) { return n != null; });
    var ranked = (platformPosts || peers).filter(function (row) { return engagementOf(row); }).sort(function (a, b) { return Number(engagementOf(b).display) - Number(engagementOf(a).display); });
    var place = ranked.findIndex(function (row) { return row.id === item.id; });
    var themes = themeIdsOf(item).map(themeName).join(", ");
    var comments = commentsOn(item);
    var pos = comments.filter(function (row) { return row.label && row.label.sentiment === "positive"; }).length;
    var neu = comments.filter(function (row) { return row.label && row.label.sentiment === "neutral"; }).length;
    var neg = comments.filter(function (row) { return row.label && row.label.sentiment === "negative"; }).length;
    var sent = comments.length ? (pos + " " + t("praise_pos") + ", " + neu + " " + t("neu") + ", " + neg + " " + t("praise_neg")) : "–";
    var rank = place >= 0 ? t("rank_line").replace("{n}", String(place + 1)).replace("{all}", String(ranked.length)).replace("{platform}", platform) : "–";
    return '<div class="post-panel">' +
      "<p><strong>" + esc(brandName(item.brand)) + "</strong> · " + esc(platform) + " · " + when(item.date) + " · " + esc(formatLabel(item.format) || "–") + "</p>" +
      "<p>" + esc(item.title || "–") + "</p>" +
      "<p>" + esc(t("views")) + " " + esc(shownMetric(item, "views")) + " · " + esc(t("likes")) + " " + esc(shownMetric(item, "likes")) + " · " + esc(t("reactions")) + " " + esc(shownMetric(item, "reactions")) + " · " + esc(t("comments")) + " " + esc(shownMetric(item, "comments")) + " · " + esc(t("shares")) + " " + esc(shownMetric(item, "shares")) + "</p>" +
      "<p>" + esc(themes || "–") + "</p>" +
      "<p>" + esc(timesPhrase(views, medianOf(viewPeers), viewPeers.length, t("views"), platform)) + "</p>" +
      "<p>" + esc(timesPhrase(likes, medianOf(likePeers), likePeers.length, t("likes"), platform)) + "</p>" +
      "<p>" + esc(rank) + "</p>" +
      "<p>" + esc(t("comment_sent")) + ": " + esc(sent) + "</p>" +
      (item.url ? '<p><a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a></p>" : "<p>–</p>") +
      '<div class="later" data-later="1"></div></div>';
  }
  function postKey(item) {
    return String((item && item.id) || "").split(":").pop();
  }
  function postImage(item) {
    if (item.image) return item.image;
    if (item.image_file) return String(item.image_file);
    var extra = state.thumbs && state.thumbs[postKey(item)];
    return extra || "";
  }
  function imgTag(src, wide) {
    var w = wide ? 320 : 240;
    var h = wide ? 180 : 300;
    return '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async" width="' + w + '" height="' + h + '">';
  }
  function compactCount(n) {
    var v = Number(n);
    if (!isFinite(v)) return "–";
    var sign = v < 0 ? "−" : "";
    var abs = Math.abs(v);
    if (abs >= 1000000) return sign + String(Math.round(abs / 10000) / 100) + "M";
    if (abs >= 1000) return sign + String(Math.round(abs / 100) / 10) + "K";
    return sign + String(Math.round(abs));
  }
  function metricBits(item) {
    var bits = [];
    function add(keys, label) {
      var n = metricNumber(item, keys);
      if (n == null) return;
      bits.push(esc(label) + " " + String(n));
    }
    add(["views"], t("views"));
    add(["likes", "reactions"], t("likes"));
    add(["comments", "replies"], t("comments"));
    add(["shares", "reposts"], t("shares"));
    return bits;
  }
  function metricRow(item) {
    var bits = metricBits(item);
    if (!bits.length) return "";
    return '<p class="cw-nums">' + bits.map(function (bit) { return "<span>" + bit + "</span>"; }).join("") + "</p>";
  }
  function gridCard(item) {
    var brand = (state.data.brands || []).filter(function (row) { return row.id === item.brand; })[0] || {};
    var color = item.brand === "malee" ? "#0072B2" : (brand.color || "#1A1814");
    var img = postImage(item);
    var play = (item.channel === "tiktok" || item.format === "video") ? '<span class="cw-play" aria-hidden="true"></span>' : "";
    var media = img
      ? imgTag(img, false) + play
      : '<span class="cw-missing">' + platformIcon(item.channel, channelName(item.channel)) + "<span>Image not collected</span><span>ไม่มีรูป</span></span>";
    var cap = item.title || "";
    var open = !!state.openCaps[item.id];
    return '<article class="cw-card post-card' + (item.brand === "malee" ? " cw-ours" : "") + (img ? "" : " cw-noimg") + '" data-post-id="' + esc(postKey(item)) + '">' +
      '<div class="cw-media">' + media + "</div>" +
      '<div class="cw-body">' +
      '<p class="cw-who"><span class="cw-mark" style="background:' + esc(color) + '"></span><strong>' + esc(brandName(item.brand)) + "</strong></p>" +
      '<p class="cw-meta">' + whenShort(item.date) + " " + platformIcon(item.channel, channelName(item.channel)) + "</p>" +
      '<p class="cw-cap' + (open ? " open" : "") + '">' + esc(cap || "–") + "</p>" +
      '<button type="button" class="cw-more text-link" data-more="' + esc(item.id) + '" hidden>' + esc(open ? t("less_bi") : t("more_bi")) + "</button>" +
      metricRow(item) +
      (item.url ? '<p class="cw-link"><a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a></p>" : "") +
      "</div></article>";
  }
  function sortFeed(posts) {
    var list = posts.slice();
    function value(item, keys) {
      return metricNumber(item, keys);
    }
    if (state.feedSort === "views" || state.feedSort === "likes") {
      var keys = state.feedSort === "views" ? ["views"] : ["likes", "reactions"];
      list.sort(function (a, b) {
        var left = value(a, keys);
        var right = value(b, keys);
        if (left == null && right == null) return 0;
        if (left == null) return 1;
        if (right == null) return -1;
        return right - left;
      });
    } else if (state.feedSort === "eng") {
      list.sort(function (a, b) {
        var left = engagementOf(a);
        var right = engagementOf(b);
        return Number(right ? right.display : -1) - Number(left ? left.display : -1);
      });
    } else {
      list.sort(function (a, b) { return String(b.datetime || b.date || "").localeCompare(String(a.datetime || a.date || "")); });
    }
    return list;
  }
  function insightFor(id) {
    var key = String(id || "").split(":").pop();
    var row = state.insights && (state.insights[key] || state.insights[id]);
    if (!row || (!row.en && !row.th)) return null;
    return row;
  }
  function insightPack(ins) {
    return state.lang === "th" ? (ins.th || ins.en || {}) : (ins.en || ins.th || {});
  }
  function topCard(item, rank) {
    var brand = (state.data.brands || []).filter(function (row) { return row.id === item.brand; })[0] || {};
    var color = item.brand === "malee" ? "#0072B2" : (brand.color || "#1A1814");
    var img = postImage(item);
    var key = metricNumber(item, ["views"]);
    var keyLabel = t("views");
    if (key == null) { key = metricNumber(item, ["likes", "reactions"]); keyLabel = t("likes"); }
    var shown = key == null ? "–" : compactCount(key);
    var insight = insightFor(item.id);
    var open = state.analysisId === item.id;
    var play = (item.channel === "tiktok" || item.format === "video") ? '<span class="cw-play" aria-hidden="true"></span>' : "";
    var media = img ? imgTag(img, false) + play : '<span class="cw-missing">' + platformIcon(item.channel, channelName(item.channel)) + "</span>";
    var pack = insight ? insightPack(insight) : null;
    var box = insight ? '<button type="button" class="cw-an" data-analysis="' + esc(item.id) + '" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="cw-top-detail"><span class="an-k">' + esc(t("analysis_bi")) + '</span><span class="why-short">' + esc(pack.why_short || pack.why || "") + '</span><span class="an-more">' + esc(open ? t("less_bi") : t("more_bi")) + "</span></button>" : "";
    return '<article class="cw-top-card" data-post-id="' + esc(postKey(item)) + '">' +
      '<div class="cw-media">' + media + '<span class="cw-rank">' + String(rank) + "</span></div>" +
      '<div class="cw-body"><p class="cw-who"><span class="cw-mark" style="background:' + esc(color) + '"></span><strong>' + esc(brandName(item.brand)) + "</strong></p>" +
      '<p class="cw-meta">' + whenShort(item.date) + " " + platformIcon(item.channel, channelName(item.channel)) + "</p>" +
      '<p class="cw-cap cw-one">' + esc(item.title || "–") + "</p>" +
      '<p class="cw-nums"><span>' + esc(keyLabel) + " " + esc(shown) + "</span></p>" +
      box + "</div></article>";
  }
  function analysisDetail(posts) {
    var ins = insightFor(state.analysisId);
    if (!ins) return "";
    var item = posts.filter(function (row) { return row.id === state.analysisId || postKey(row) === String(state.analysisId).split(":").pop(); })[0];
    if (!item) return "";
    var pack = insightPack(ins);
    var peers = posts.filter(function (row) { return row.brand === item.brand && row.channel === item.channel; });
    var views = metricNumber(item, ["views"]);
    var likes = metricNumber(item, ["likes", "reactions"]);
    var viewPeers = peers.map(function (row) { return metricNumber(row, ["views"]); }).filter(function (n) { return n != null; });
    var likePeers = peers.map(function (row) { return metricNumber(row, ["likes", "reactions"]); }).filter(function (n) { return n != null; });
    var html = '<div id="cw-top-detail">';
    html += "<h3>" + esc(t("analysis_bi")) + "</h3>";
    html += "<p><strong>" + esc(brandName(item.brand)) + "</strong> · " + esc(channelName(item.channel)) + " · " + when(item.date) + "</p>";
    html += '<p class="unverified">' + esc(t("ai_unverified")) + "</p>";
    if (pack.why || pack.why_short) html += "<h3>" + esc(t("why_worked")) + "</h3><p>" + esc(pack.why || pack.why_short) + "</p>";
    if (views != null) html += "<p>" + esc(timesPhrase(views, medianOf(viewPeers), viewPeers.length, t("views"), channelName(item.channel))) + "</p>";
    html += "<p>" + esc(timesPhrase(likes, medianOf(likePeers), likePeers.length, t("likes"), channelName(item.channel))) + "</p>";
    if (pack.learning) html += "<h3>" + esc(t("key_learning")) + "</h3><p>" + esc(pack.learning) + "</p>";
    if (pack.recommendation) {
      html += "<h3>" + esc(t("rec_malee")) + "</h3><p>" + esc(pack.recommendation) + "</p>";
      if (/Legal|อย|กฎหมาย/.test(pack.recommendation)) html += '<p class="hint">' + esc(t("why_legal")) + "</p>";
    }
    html += '<p><button type="button" class="text-link" data-analysis="' + esc(item.id) + '" aria-expanded="true" aria-controls="cw-top-detail">' + esc(t("less_bi")) + "</button></p>";
    return html + "</div>";
  }
  function topStrip(posts) {
    var groups = "";
    ["facebook", "tiktok"].forEach(function (channel) {
      if (state.channel !== "all" && state.channel !== channel) return;
      var mine = posts.filter(function (item) { return item.channel === channel; }).slice().sort(function (a, b) {
        var left = engagementOf(a);
        var right = engagementOf(b);
        return Number(right ? right.display : -1) - Number(left ? left.display : -1);
      }).slice(0, 5);
      if (!mine.length) return;
      groups += '<div class="cw-top-group" data-channel="' + channel + '"><h3>' + platformIcon(channel, channelName(channel)) + esc(channelName(channel)) + '</h3><div class="cw-top">';
      mine.forEach(function (item, index) { groups += topCard(item, index + 1); });
      groups += "</div>";
      var openedHere = mine.some(function (item) { return item.id === state.analysisId || postKey(item) === String(state.analysisId || "").split(":").pop(); });
      if (openedHere) groups += analysisDetail(posts);
      groups += "</div>";
    });
    if (!groups) return "";
    return '<section id="top-strip"><h2>' + esc(t("top_strip")) + "</h2>" + groups + "</section>";
  }
  function feedBlock(posts) {
    var html = '<section id="content-feed"><div class="feed-head"><h2>' + esc(t("feed_list")) + "</h2>";
    html += '<label class="feed-sort">' + esc(t("sort_label")) + ' <select id="feed-sort">';
    [["new", "sort_new"], ["views", "sort_views"], ["likes", "sort_likes"], ["eng", "sort_eng"]].forEach(function (pair) {
      html += '<option value="' + pair[0] + '"' + (state.feedSort === pair[0] ? " selected" : "") + ">" + esc(t(pair[1])) + "</option>";
    });
    html += "</select></label></div>";
    html += '<p class="hint" id="feed-count">' + esc(listedPhrase(posts.length)) + "</p>";
    html += '<div class="cw-feed">';
    if (!posts.length) html += "<p>–</p>";
    html += posts.map(gridCard).join("");
    return html + "</div></section>";
  }
  function drillPack(where) {
    return where === "overview" ? state.drillOverview : state.drillPosts;
  }
  function drillHtml(where) {
    var pack = drillPack(where);
    if (!pack) return "";
    var posts = pack.posts || [];
    var id = where === "overview" ? "click-list-overview" : "click-list";
    var html = '<section class="click-list" id="' + id + '">';
    html += '<div class="click-bar"><button type="button" data-drill-back="' + where + '">' + esc(t("back_table")) + '</button><button type="button" data-drill-close="' + where + '">' + esc(t("close")) + "</button></div>";
    html += "<h2>" + esc(pack.title) + "</h2>";
    if (pack.note) html += '<p class="hint" id="' + (where === "overview" ? "not-post-based-overview" : "not-post-based") + '">' + esc(pack.note) + "</p>";
    html += '<p class="hint" id="' + (where === "overview" ? "list-count-overview" : "list-count") + '">' + esc(listedPhrase(posts.length)) + "</p>";
    html += '<div class="cw-feed">' + posts.map(gridCard).join("") + "</div></section>";
    return html;
  }
  function originSelector(el) {
    if (!el) return "";
    var gap = el.getAttribute("data-gap");
    if (gap) return '[data-gap="' + gap.replace(/"/g, "") + '"]';
    var mark = el.getAttribute("data-gap-marker");
    if (mark) return '[data-gap-marker="' + mark.replace(/"/g, "") + '"]';
    var bxp = el.getAttribute("data-bxp");
    if (bxp) return '[data-bxp="' + bxp.replace(/"/g, "") + '"]';
    var verdict = el.getAttribute("data-verdict");
    if (verdict) return '[data-verdict="' + verdict.replace(/"/g, "") + '"]';
    var show = el.getAttribute("data-show-theme");
    if (show) return '[data-show-theme="' + show.replace(/"/g, "") + '"]';
    return "";
  }
  function listMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  }
  function reveal(el) {
    if (!el) return;
    var head = el.querySelector("h2, h3") || el;
    head.setAttribute("tabindex", "-1");
    var scrollTarget = el.classList && el.classList.contains("click-list") ? el : head;
    var offset = pinOffset() + 12;
    var top = scrollTarget.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: listMotion() });
    head.focus({ preventScroll: true });
  }
  function openList(where, title, posts, note, origin) {
    var pack = { title: title, posts: posts || [], note: note || "", origin: originSelector(origin), y: window.scrollY };
    if (where === "overview") state.drillOverview = pack;
    else state.drillPosts = pack;
    renderExplorer();
    if (document.getElementById("bxp")) renderBxp();
    if (where === "overview") renderVerdicts();
    reveal(document.getElementById(where === "overview" ? "click-list-overview" : "click-list"));
  }
  function closeList(where) {
    if (where === "overview") state.drillOverview = null;
    else state.drillPosts = null;
    renderExplorer();
    if (document.getElementById("bxp")) renderBxp();
    if (where === "overview") renderVerdicts();
  }
  function backToOrigin(where) {
    var pack = drillPack(where);
    closeList(where);
    if (!pack) return;
    var el = pack.origin ? document.querySelector(pack.origin) : null;
    if (el) {
      el.setAttribute("tabindex", "-1");
      el.scrollIntoView({ behavior: listMotion(), block: "center" });
      el.focus({ preventScroll: true });
    } else window.scrollTo({ top: pack.y || 0, behavior: listMotion() });
  }
  function countBits(item) {
    const fields = item.channel === "x"
      ? [["likes", "likes"], ["replies", "replies"], ["reposts", "reposts"], ["quotes", "quotes"], ["impressions", "impressions"]]
      : item.channel === "tiktok"
      ? [["views", "views"], ["likes", "likes"], ["comments", "comments"], ["shares", "shares"]]
      : [["reactions", "reactions"], ["comments", "comments"], ["shares", "shares"], ["views_display", "views_as_shown"]];
    return fields.map(function (pair) {
      const entry = item.metrics && item.metrics[pair[0]];
      if (!entry) return "";
      return '<span class="pair"><span class="k">' + esc(t(pair[1])) + "</span> " + metric(entry) + "</span>";
    }).join("");
  }
  function formatLabel(fmt) {
    const key = { video: "format_video", photo: "format_photo", album: "format_album", carousel: "format_carousel", text: "format_text" }[fmt];
    return key ? t(key) : "";
  }
  function snapshotBoxes() {
    var html = "<h2>" + esc(t("snap_title")) + "</h2><div class=\"snap-grid\">";
    (state.data.coverage || []).forEach(function (row) {
      if (row.brand && !state.brands.has(row.brand)) return;
      if (state.channel !== "all" && row.channel !== state.channel) return;
      var brand = (state.data.brands || []).find(function (item) { return item.id === row.brand; });
      var social = (state.data.social_accounts || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      var hold = (state.data.hold_snapshots || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      var ad = (state.data.ad_counts || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      var figure = "";
      var label = t("followers");
      if (social && social.metrics && social.metrics.followers) { figure = metric(social.metrics.followers); label = t("followers"); }
      else if (hold && hold.metrics && hold.metrics.followers) { figure = metric(hold.metrics.followers); label = t("followers"); }
      else if (ad && ad.metrics && ad.metrics.official_count) { figure = metric(ad.metrics.official_count); label = t("official"); }
      else if (social && social.metrics && social.metrics.posts_current) { figure = metric(social.metrics.posts_current); label = t("posts_now"); }
      else figure = esc(t("no_data_dash"));
      var status = statusLabel(row.status);
      html += '<article class="snap">' +
        '<div class="bhead">' + (brand ? brandLogo(brand) : "") + platformIcon(row.channel, channelName(row.channel)) + "</div>" +
        '<div class="big">' + figure + "</div>" +
        '<div class="lbl">' + esc(label) + "</div>" +
        '<div class="bhead"><strong>' + esc(brand ? brand.name : row.brand) + "</strong>" +
        (brand && brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") +
        ' <span class="hs">' + esc(status) + "</span></div></article>";
    });
    return html + "</div>";
  }
  function renderSnapshots() {
    var root = document.getElementById("snapshots");
    if (root) root.innerHTML = snapshotBoxes();
  }
  function brandCards() {
    return '<p><a href="#scores" data-goto="scores" data-goto-id="snapshots">' + esc(t("snap_title")) + "</a></p>";
  }
  function sentimentName(name) {
    const bag = I18N[state.lang] || I18N.en;
    return bag["sent_" + name] || I18N.en["sent_" + name] || name;
  }

  function compareRow(label, builder) {
    const cells = selectedBrands().map(function (brand) {
      const entry = builder(brand.id);
      return '<div class="cell' + (brand.us ? " us" : "") + '"><span class="bn">' + esc(brand.name) + (brand.us ? " · " + esc(t("us")) : "") + "</span>" + (entry ? metric(entry) : nodata()) + "</div>";
    }).join("");
    return '<article class="crow"><div class="cl">' + esc(label) + '</div><div class="cells">' + cells + "</div></article>";
  }

  function compareRowsHtml(posts, comments, ads) {
    if (!selectedBrands().length) return "<p>" + nodata() + "</p>";
    let html = "";
    function of(list, brand, extra) {
      return list.filter(function (item) { return item.brand === brand && (!extra || extra(item)); });
    }
    html += compareRow(t("fb_posts"), function (brand) {
      return countMetric(of(posts, brand, function (item) { return item.kind === "post" && item.channel === "facebook"; }), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: "" };
      });
    });
    html += compareRow(t("x_mentions"), function (brand) {
      return countMetric(of(posts, brand, function (item) { return item.kind === "post" && item.channel === "x"; }), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: "" };
      });
    });
    html += compareRow(t("comments_saved"), function (brand) {
      return countMetric(of(comments, brand), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: String(item.title || "").slice(0, 60) };
      });
    });
    html += compareRow(t("ads_started"), function (brand) {
      return countMetric(of(ads, brand), function (item) {
        return { url: item.url, collected_at: item.collected_at, method: item.method, label: "" };
      });
    });
    html += compareRow(t("reaction_sum"), function (brand) {
      return sumMetric(of(posts, brand, function (item) { return item.channel === "facebook"; }), function (item) {
        return item.metrics && item.metrics.reactions;
      });
    });
    html += compareRow(t("rounded_posts"), function (brand) {
      const rows = of(posts, brand, function (item) {
        return item.channel === "facebook" && item.metrics && item.metrics.reactions && !item.metrics.reactions.summable;
      });
      return countMetric(rows, function (item) {
        return item.metrics.reactions.sources[0];
      });
    });
    html += compareRow(t("x_likes"), function (brand) {
      return sumMetric(of(posts, brand, function (item) { return item.channel === "x"; }), function (item) {
        return item.metrics && item.metrics.likes;
      });
    });
    return html;
  }
  function accountCardsHtml() {
    let html = "";
    const accounts = (state.data.accounts || []).filter(snapVisible);
    if (!accounts.length) html += "<p>" + nodata() + "</p>";
    accounts.forEach(function (account) {
      const roleMap = (state.data.role_labels || {})[account.role] || null;
      const role = roleMap ? (state.lang === "th" ? roleMap.th : roleMap.en) : String(account.role || "").replace(/_/g, " ");
      const handle = account.handle ? "@" + account.handle : "";
      html += '<article class="card"><div class="post-top"><strong>' + esc(brandName(account.brand)) + "</strong><span>" + esc(handle) + "</span><span>" + (hasMeasurement(role) ? "" : esc(role)) + "</span></div>" +
        '<div class="mrow">' +
        '<span class="pair"><span class="k">' + esc(t("followers")) + "</span> " + metric(account.metrics.followers) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("following")) + "</span> " + metric(account.metrics.following) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("account_posts")) + "</span> " + metric(account.metrics.tweet_count) + "</span>" +
        '<span class="pair"><span class="k">' + esc(t("nov_posts")) + "</span> " + metric(account.metrics.nov_2026_brand_posts) + "</span>" +
        "</div><p>" + esc(t("last_post")) + " " + (account.last_post_at ? when(account.last_post_at) : nodata()) +
        (account.profile_url ? ' <a href="' + esc(account.profile_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>" : "") +
        "</p></article>";
    });
    return html;
  }
  function renderComparison(posts, comments, ads) {
    const root = document.getElementById("compare");
    if (!root) return;
    void posts;
    void comments;
    void ads;
    root.innerHTML = "<h2>" + esc(t("compare_title")) + "</h2><p class=\"hint\">" + esc(t("compare_hint")) + "</p>" +
      '<p><a href="#posts" data-goto="posts" data-goto-id="compare-rows">' + esc(t("freq_title")) + "</a></p>";
  }

  function renderCoverage(root) {
    let html = "<h2>" + esc(t("coverage_title")) + "</h2><p class=\"hint\">" + esc(t("coverage_note")) + "</p>";
    if (!state.data.sections.coverage || !state.data.coverage) {
      html += "<p>" + nodata() + " " + esc(t("no_coverage")) + "</p>";
      root.innerHTML = html;
      return;
    }
    const rows = state.data.coverage.filter(function (row) {
      if (row.brand && !state.brands.has(row.brand)) return false;
      if (state.channel !== "all" && row.channel !== state.channel) return false;
      return true;
    });
    if (!rows.length) {
      html += "<p>" + nodata() + " " + esc(t("filter_empty")) + "</p>";
      root.innerHTML = html;
      return;
    }
    function coverFigure(row) {
      var social = (state.data.social_accounts || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      var hold = (state.data.hold_snapshots || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      var ad = (state.data.ad_counts || []).find(function (item) { return item.brand === row.brand && item.channel === row.channel; });
      if (social && social.metrics && social.metrics.followers) return metric(social.metrics.followers);
      if (hold && hold.metrics && hold.metrics.followers) return metric(hold.metrics.followers);
      if (ad && ad.metrics && ad.metrics.official_count) return metric(ad.metrics.official_count);
      if (social && social.metrics && social.metrics.posts_current) return metric(social.metrics.posts_current);
      return esc(t("no_data_dash"));
    }
    html += '<p class="caveat">' + esc(t("coverage_prev_note")) + "</p>";
    html += '<div class="table-scroll"><table class="resp" id="coverage-table"><thead><tr><th>' + esc(t("period")) + "</th><th>" + esc(t("brand")) + "</th><th>" + esc(t("channel")) + "</th><th>" + esc(t("status")) + "</th><th>" + esc(t("followers")) + "</th><th>" + esc(t("note")) + "</th><th>" + esc(t("source")) + "</th></tr></thead><tbody>";
    rows.forEach(function (row) {
      const reason = state.lang === "th" ? row.reason_th : row.reason_en;
      let reasonHtml = "";
      if (reason && !hasMeasurement(reason)) reasonHtml = esc(reason);
      else if (reason && row.evidence_url && row.collected_at && row.method) {
        reasonHtml = '<span class="ev" data-evidence="' + enc([{ url: row.evidence_url, collected_at: row.collected_at, method: row.method, label: "" }]) + '">' + esc(reason) + "</span>";
      }
      html += "<tr><td>" + esc(t("window_current")) + "</td><td>" + esc(brandName(row.brand)) + "</td><td>" + esc(channelName(row.channel)) + '</td><td><span class="pill ' + esc(row.status) + '">' + esc(statusLabel(row.status)) + "</span></td><td>" + coverFigure(row) + "</td><td>" + reasonHtml + "</td><td>" +
        (row.evidence_url ? '<a href="' + esc(row.evidence_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>" : "") + "</td></tr>";
    });
    const prevRows = (state.data.coverage_previous || []).filter(function (row) {
      if (row.brand && row.brand !== "all" && !state.brands.has(row.brand)) return false;
      if (state.channel !== "all" && row.channel !== state.channel) return false;
      return true;
    });
    prevRows.forEach(function (row) {
      const sources = row.source_url && String(row.source_url).indexOf("http") === 0 && row.collected_at
        ? [{ url: row.source_url, collected_at: row.collected_at, method: "coverage_previous.csv", label: row.status || "" }]
        : [];
      const statusKey = String(row.status || "").toLowerCase();
      const statusText = statusKey === "partial" ? t("status_partial") : statusKey === "complete" ? t("status_complete") : (statusKey === "no data" || statusKey === "no_data") ? t("no_data") : (row.status || t("no_data"));
      html += "<tr><td>" + esc(t("window_previous")) + "</td><td>" + esc(row.brand === "all" ? t("all") : brandName(row.brand)) + "</td><td>" + esc(channelName(row.channel)) + '</td><td><span class="pill ' + (statusKey === "partial" ? "partial" : esc(statusKey.replace(" ", "_"))) + '">' + esc(statusText) + "</span></td><td>" + esc(t("no_data_dash")) + "</td><td>" +
        (row.note ? sourcedText(row.note, sources) : "") + "</td><td>" +
        (row.source_url ? '<a href="' + esc(row.source_url) + '" target="_blank" rel="noopener">' + esc(t("open_source")) + "</a>" : "") + "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += '<details><summary class="toggle" aria-expanded="false">' + esc(t("snapshots")) + "</summary>" + accountCardsHtml() + "</details>";
    root.innerHTML = html;
  }

  function renderTopPosts() {
    const root = document.getElementById("top-posts");
    if (!root) return;
    root.innerHTML = '<p><a href="#posts" data-goto="posts" data-goto-id="top-strip">' + esc(t("top_strip")) + "</a></p>";
  }
  var THEME_DEFS = [
    { id: "promo", re: /โปรโมชั่น|โปรโมชัน|ลดอย่างแรง|ส่วนลด|แจก|payday|all member|แต้ม|แถม|บาท|ราคา/i, synonyms: ["โปร", "โปรโมชั่น", "โปรโมชัน", "promo", "promotion", "discount", "sale", "ลด", "แจก", "ราคา", "บาท"] },
    { id: "new_product", re: /เปิดตัว|รสชาติใหม่|รสใหม่|สูตรใหม่|just squeezed|พลัสแมกนีเซียม|plus magnesium|coming soon|ใหม่!/i, synonyms: ["สินค้าใหม่", "new product", "launch", "เปิดตัว", "ใหม่", "just squeezed"] },
    { id: "recipe", re: /เมนู|americano|recipe|วิธีชง|จับคู่|เมนูโปรด|moccona|supermatcha/i, synonyms: ["สูตร", "เมนู", "recipe", "menu", "ชง", "วิธีดื่ม", "usage"] },
    { id: "product_flavour", productSub: true, re: /ชาพีช|ชามะขาม|ชาผลไม้|ฟรุ๊ตที|ฟรุตที|fruit\s*tea|น้ำส้ม|ทิปโก้น้ำส้ม|tipconfc|ทับทิม|สับปะรด|เอสเพรสโซ่?|mon\s?passion|black\s*&\s*white|blackandwhite/i, synonyms: ["รส", "flavour", "ชาพีช", "น้ำส้ม", "เอสเพรสโซ"] },
    { id: "product_taste", productSub: true, re: /เปรี้ยว|หวาน|กลมกล่อม|เข้มข้น|รสชาติแท้|หอมกรุ่น|สดใหม่|หอม/i, synonyms: ["รสชาติ", "taste", "เปรี้ยว", "หวาน", "หอม"] },
    { id: "product_health", productSub: true, re: /แมกนีเซียม|magnesium|วิตามิน|vitamin|ไฟเบอร์|fibre|fiber|collagen|คอลลาเจน|สมุนไพร|ขมิ้น|turmeric|สุขภาพ|healthy|พลังงาน|ภูมิคุ้มกัน/i, synonyms: ["สุขภาพ", "health", "วิตามิน", "แมกนีเซียม"] },
    { id: "product_occasion", productSub: true, re: /เบรก|break|มื้อเช้า|ตอนเช้า|ออฟฟิศ|เดดไลน์|ออกกำลัง|หลังวิ่ง|ปิกนิก/i, synonyms: ["จังหวะ", "occasion", "เบรก", "เช้า", "ออฟฟิศ"] },
    { id: "product_pack", productSub: true, re: /\d+\s*มล\.?|\d+\s*ml\b|กล่องใหม่|ยกลัง|ขนาด\s*\d|แพ็ค|แพ็ก|ขวด/i, synonyms: ["ขนาด", "pack", "มล", "กล่อง", "ขวด"] },
    { id: "product_general", residual: true, re: /น้ำมะพร้าว|coconut|น้ำผลไม้|juice|ฟรุ๊ตที|ฟรุตที|fruit tea|ชาพีช|ชามะขาม|ชาผลไม้|น้ำส้ม|ทิปโก้น้ำส้ม|tipconfc|ทับทิม|สับปะรด|magnesium|แมกนีเซียม|fibre|ไฟเบอร์|collagen|วิตามิน|turmeric|ขมิ้น|สมุนไพร|ชาดำ|\btea\b|#?unif\b|#?ยูนิฟ|mon\s?passion|กาแฟ|เอสเพรสโซ่?|tipcoherbs|black\s*&\s*white|blackandwhite/i, synonyms: ["สินค้า", "product", "น้ำมะพร้าว", "กาแฟ"] },
    { id: "campaign", re: /แคมเปญ|campaign|กิจกรรม|giveaway|ลุ้นรับ|ชวนมา|challenge/i, synonyms: ["แคมเปญ", "campaign", "กิจกรรม", "giveaway"] },
    { id: "corporate", re: /รางวัล|superbrands|ผู้ถือหุ้น|งบการเงิน|csr|ความยั่งยืน/i, synonyms: ["องค์กร", "corporate", "รางวัล", "superbrands", "csr"] },
    { id: "seasonal", re: /ลอยกระทง|loy krathong|สงกรานต์|ปีใหม่|คริสต์มาส|christmas|ตรุษ|วันพ่อ|วันแม่|วันหยุด|เทศกาล|merrychristmas|ฮาโลวีน|halloween|วาเลนไทน์|valentine/i, synonyms: ["เทศกาล", "seasonal", "festival", "ลอยกระทง", "วันหยุด", "christmas", "คริสต์มาส", "ตรุษ", "ฮาโลวีน", "วาเลนไทน์"] },
    { id: "where_to_buy", re: /7-?\s*eleven|เซเว่น|หรือช้อปออนไลน์ได้ที่|กูร์เมต์\s*มาร์เก็ต|gourmet\s*market/i, synonyms: ["หาซื้อ", "where to buy", "7-eleven", "เซเว่น", "กูร์เมต์ มาร์เก็ต"] },
    { id: "complaint_response", re: /ผิดปกติ|ขอโทษ|ชี้แจง|ร้องเรียน|sorry|สีเหมือนน้ำชา/i, synonyms: ["ร้องเรียน", "complaint", "ขอโทษ", "apology", "สีชา", "tea-coloured", "tea coloured"] }
  ];
  var PRESENTER_RE = /บิวกิ้น|billkin|เซียวจ้าน|xiao\s?zhan|xiaozhan|เฉินเจ๋อหย่วน|chen zhe|พรีเซนเตอร์|ambassador|greatwarintorn/i;
  var PRESENTER_SYNONYMS = ["พรีเซนเตอร์", "presenter", "celebrity", "ดารา", "เซเลบ", "billkin", "บิวกิ้น", "เซียวจ้าน"];
  var THEME_IDEAS = {
    promo: {
      en: [
        "Put the price and the end date in the first two lines. The matched promo captions that name a baht price do this.",
        "If the post is a giveaway, say what is given in the same caption. The rule matches posts that use แจก.",
        "Keep one offer in the post. A second offer in the same caption is a different post in this file."
      ],
      th: [
        "ใส่ราคาและวันสิ้นสุดในสองบรรทัดแรก โพสต์โปรที่ระบุราคาเป็นบาทในไฟล์นี้ทำแบบนั้น",
        "ถ้าเป็นโพสต์แจกของ ให้บอกในแคปชันเดียวกันว่าแจกอะไร กฎนี้จับโพสต์ที่มีคำว่าแจกซึ่งทำแบบนั้น",
        "หนึ่งโพสต์หนึ่งข้อเสนอ ข้อเสนอที่สองในแคปชันเดียวกันเป็นคนละโพสต์ในไฟล์นี้"
      ]
    },
    new_product: {
      en: [
        "Open with the new name. The highest posts in this theme start with a new line such as Cocomax Plus Magnesium or Just Squeezed.",
        "Say the one new thing, such as magnesium or the fruit, in that first sentence.",
        "Use one product in the post. The matched launch captions name one line."
      ],
      th: [
        "ขึ้นต้นด้วยชื่อสินค้าใหม่ โพสต์ที่การมีส่วนร่วมสูงในธีมนี้ขึ้นต้นด้วยไลน์ใหม่ เช่น โคโค่แม็กพลัสแมกนีเซียม หรือ Just Squeezed",
        "บอกสิ่งที่ใหม่เพียงอย่างเดียว เช่น แมกนีเซียมหรือผลไม้ ในประโยคแรกนั้น",
        "หนึ่งโพสต์หนึ่งสินค้า แคปชันเปิดตัวที่ตรงกฎระบุไลน์เดียว"
      ]
    },
    recipe: {
      en: [
        "Name the menu in the first line, as the IF matcha and IF coconut-coffee captions do.",
        "Write the short steps in the caption rather than only on the picture.",
        "On TikTok, use the format field the matched posts already use. Do not assume a format the file did not record."
      ],
      th: [
        "ตั้งชื่อเมนูในบรรทัดแรก แบบแคปชันอีฟมัทฉะและอีฟกาแฟน้ำมะพร้าว",
        "เขียนขั้นตอนสั้นๆ ในแคปชัน ไม่ใช่ไว้บนรูปอย่างเดียว",
        "บนทิกท็อก ให้ใช้รูปแบบที่โพสต์ที่ตรงกฎบันทึกไว้แล้ว อย่าสมมติรูปแบบที่ไฟล์ไม่ได้บันทึก"
      ]
    },
    presenter: {
      en: [
        "Put the product in the same sentence as the presenter. The highest Facebook posts in this theme are Cocomax posts that name Billkin and the magnesium line together.",
        "On X, this theme is mostly posts typed fan. Read an X spike here as fan talk, not as the brand posting more.",
        "Add one product fact, taste, price, or what is new, in the brand's own presenter post."
      ],
      th: [
        "ใส่ชื่อสินค้าในประโยคเดียวกับพรีเซนเตอร์ โพสต์เฟซบุ๊กที่การมีส่วนร่วมสูงในธีมนี้เป็นโพสต์โคโค่แม็กที่ระบุบิวกิ้นและไลน์แมกนีเซียมพร้อมกัน",
        "บน X ธีมนี้ส่วนใหญ่เป็นโพสต์ประเภทแฟน ให้อ่านยอดที่พุ่งบน X ว่าเป็นการคุยของแฟน ไม่ใช่แบรนด์โพสต์มากขึ้น",
        "ใส่ข้อเท็จจริงของสินค้าหนึ่งอย่าง รสชาติ ราคา หรือสิ่งที่ใหม่ ในโพสต์พรีเซนเตอร์ของแบรนด์เอง"
      ]
    },
    seasonal: {
      en: [
        "Name the occasion in the first line. Matched captions name Loy Krathong, Christmas, or Chinese New Year.",
        "Name the drink in the next line of that same caption.",
        "Keep the festival name and the drink together. Do not add a claim the caption does not make."
      ],
      th: [
        "ระบุเทศกาลในบรรทัดแรก แคปชันที่ตรงกฎระบุลอยกระทง คริสต์มาส หรือตรุษจีน",
        "ระบุเครื่องดื่มในบรรทัดถัดไปของแคปชันเดียวกัน",
        "ให้ชื่อเทศกาลกับชื่อเครื่องดื่มอยู่ด้วยกัน อย่าเพิ่มข้ออ้างที่แคปชันไม่ได้บอก"
      ]
    },
    complaint_response: { en: [], th: [] },
    product: {
      en: [
        "Name the drink in the first line. The posts this rule matches do that with coconut water, juice, or tea.",
        "If a presenter is also tagged, put the drink in the same sentence as the name.",
        "One drink per post, matching the captions that name a single product."
      ],
      th: [
        "ระบุชื่อเครื่องดื่มในบรรทัดแรก โพสต์ที่ตรงกฎนี้ทำแบบนั้นกับน้ำมะพร้าว น้ำผลไม้ หรือชา",
        "ถ้ามีป้ายพรีเซนเตอร์ด้วย ให้ใส่ชื่อเครื่องดื่มในประโยคเดียวกับชื่อคน",
        "หนึ่งโพสต์หนึ่งเครื่องดื่ม ตามแคปชันที่ระบุสินค้าเดียว"
      ]
    },
    campaign: {
      en: [
        "Name the activity in the first line. Matched captions use words such as activity, invite, or giveaway.",
        "Say what the reader does next, in that same caption.",
        "Keep the activity to one post."
      ],
      th: [
        "ระบุชื่อกิจกรรมในบรรทัดแรก แคปชันที่ตรงกฎใช้คำว่ากิจกรรม ชวน หรือแจก",
        "บอกในแคปชันเดียวกันว่าผู้อ่านต้องทำอะไรต่อ",
        "หนึ่งกิจกรรมต่อหนึ่งโพสต์"
      ]
    },
    corporate: {
      en: [
        "Lead with the award or company fact. Matched captions name Superbrands or an award.",
        "Keep the drink name in the same post so it is not only a company announcement.",
        "One company fact per post."
      ],
      th: [
        "ขึ้นต้นด้วยรางวัลหรือข้อเท็จจริงของบริษัท แคปชันที่ตรงกฎระบุ Superbrands หรือรางวัล",
        "ใส่ชื่อเครื่องดื่มในโพสต์เดียวกัน เพื่อไม่ให้เหลือแค่ประกาศองค์กร",
        "หนึ่งข้อเท็จจริงของบริษัทต่อหนึ่งโพสต์"
      ]
    }
  };

  function themeName(id) {
    return t("theme_" + id);
  }
  function isPresenterTag(item) {
    return !!(item.presenter || item.type === "fan" || PRESENTER_RE.test(item.title || ""));
  }
  function themeIdsOf(item) {
    var text = item.title || "";
    var ids = [];
    var sub = false;
    THEME_DEFS.forEach(function (theme) {
      if (theme.residual) return;
      if (theme.re.test(text)) {
        ids.push(theme.id);
        if (theme.productSub) sub = true;
      }
    });
    var general = THEME_DEFS.filter(function (theme) { return theme.residual; })[0];
    if (!sub && general && general.re.test(text)) ids.push(general.id);
    return ids;
  }
  function explorerPosts() {
    var bounds = contentBounds();
    return state.data.items.filter(function (item) {
      if (item.kind !== "post") return false;
      if (!state.brands.has(item.brand)) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (!state.types.has(item.type)) return false;
      if (!dateIn(item.date, bounds.start, bounds.end)) return false;
      return true;
    });
  }
  function sumEngagement(posts) {
    var total = 0;
    var n = 0;
    var sources = [];
    posts.forEach(function (item) {
      var figure = engagementOf(item);
      if (!figure) return;
      total += Number(figure.display);
      n += 1;
      if (n <= 8) figure.sources.forEach(function (source) { sources.push(source); });
    });
    return { total: n ? oneDecimal(total) : "", n: n, sources: sources, listed: n > 0 && n <= 8 };
  }
  function engagementHtml(sum) {
    if (!sum.n) return nodata();
    if (sum.listed && sum.sources.length && sum.sources.every(goodSource)) {
      return metric({ display: sum.total, sources: sum.sources });
    }
    return "<span>" + esc(sum.total) + "</span>";
  }
  function exampleCard(item) {
    var figure = engagementOf(item);
    var brand = state.data.brands.find(function (row) { return row.id === item.brand; });
    var caption = item.title || "";
    var img = item.image
      ? '<a class="fmedia" href="' + esc(item.url) + '" target="_blank" rel="noopener"><img src="' + esc(item.image) + '" alt=""></a>'
      : "";
    var fmt = item.format ? formatLabel(item.format) : t("format_missing");
    return '<article class="ex-post">' + img +
      '<div class="bhead">' + (brand ? brandLogo(brand) : "") + "<strong>" + esc(brandName(item.brand)) + "</strong>" +
      (isPresenterTag(item) ? ' <span class="hs">' + esc(t("tag_presenter")) + "</span>" : "") +
      (brand && brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") +
      " " + platformIcon(item.channel, channelName(item.channel)) + esc(channelName(item.channel)) +
      " <span>" + esc(fmt) + "</span> " + whenShort(item.date) + "</div>" +
      (caption ? '<p class="cap clamp">' + esc(caption) + "</p>" : "") +
      '<p class="pair"><span class="k">' + esc(t("eng_score")) + "</span> " + (figure ? metric(figure) : nodata()) + "</p>" +
      '<p><a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a></p></article>";
  }
  function countMap(posts, pick) {
    var map = {};
    posts.forEach(function (item) {
      var key = pick(item) || "";
      map[key] = (map[key] || 0) + 1;
    });
    return map;
  }
  function commonLine(posts) {
    if (!posts.length) return "";
    var platforms = countMap(posts, function (item) { return item.channel; });
    var formats = countMap(posts, function (item) { return item.format || "missing"; });
    var brands = countMap(posts, function (item) { return item.brand; });
    function join(map, labelOf) {
      return Object.keys(map).sort(function (a, b) { return map[b] - map[a]; }).map(function (key) {
        return esc(labelOf(key)) + " " + String(map[key]);
      }).join(", ");
    }
    return String(posts.length) + " " + postsWord(posts.length) + ". " +
      join(platforms, channelName) + ". " +
      join(formats, function (key) { return key === "missing" ? t("format_missing") : (formatLabel(key) || key); }) + ". " +
      join(brands, brandName) + ".";
  }
  function itemUrlIndex() {
    var map = {};
    state.data.items.forEach(function (item) {
      if (!item.url) return;
      if (!map[item.url]) map[item.url] = [];
      map[item.url].push(item);
    });
    return map;
  }
  function alertDate(alert, index) {
    var best = "";
    (alert.evidence || []).forEach(function (url) {
      (index[url] || []).forEach(function (item) {
        if (item.date && item.date > best) best = item.date;
      });
    });
    if (!best) {
      var found = String(alert.title_en || "").match(/\d{4}-\d{2}-\d{2}/g);
      if (found && found.length) best = found[found.length - 1];
    }
    return best || String(alert.collected || "").slice(0, 10);
  }
  function sortedAlerts() {
    var index = itemUrlIndex();
    var rank = { high: 0, medium: 1, low: 2 };
    return ((state.data.alerts || {}).alerts || []).map(function (alert, order) {
      return { alert: alert, order: order, date: alertDate(alert, index) };
    }).sort(function (a, b) {
      var severity = (rank[a.alert.severity] == null ? 9 : rank[a.alert.severity]) - (rank[b.alert.severity] == null ? 9 : rank[b.alert.severity]);
      if (severity) return severity;
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return a.order - b.order;
    });
  }
  function alertCard(row) {
    var alert = row.alert;
    var brand = (state.data.brands || []).find(function (item) { return item.id === alert.brand; });
    var sources = filePack(state.data.alerts, alert.evidence);
    var html = '<article class="action">';
    html += '<div class="bhead">' + (brand ? brandLogo(brand) : "") + "<strong>" + esc(brand ? brand.name : alert.brand) + "</strong>";
    if (brand && brand.us) html += ' <span class="us-tag">' + esc(t("us")) + "</span>";
    html += ' <span class="hs">' + esc(t(alert.severity) || alert.severity) + "</span> " + when(row.date) + "</div>";
    html += "<p>" + esc(alert.title_en || "") + "</p>";
    if (alert.quote_th) html += '<p lang="th">' + esc(alert.quote_th) + "</p>";
    if (alert.translation_en) html += '<p lang="en">' + esc(alert.translation_en) + "</p>";
    html += sources.length
      ? '<p><a class="ev evidence" data-evidence="' + enc(sources) + '" href="' + esc(sources[0].url) + '" target="_blank" rel="noopener">' + esc(t("evidence")) + "</a></p>"
      : "<p>" + nodata() + "</p>";
    html += "</article>";
    return html;
  }
  function canonicalKey(url) {
    var raw = String(url || "").split("#")[0];
    try {
      var parsed = new URL(raw);
      var path = parsed.pathname.replace(/\/+$/, "");
      return (parsed.hostname + path).toLowerCase();
    } catch (error) {
      return raw.split("?")[0].toLowerCase();
    }
  }
  function evidenceKeys(urls) {
    var keys = [];
    (urls || []).forEach(function (url) {
      var key = canonicalKey(url);
      if (key && keys.indexOf(key) === -1) keys.push(key);
    });
    return keys;
  }
  function buildIssueGroups() {
    var groups = {};
    function ensure(key) {
      if (!groups[key]) groups[key] = { key: key, alerts: [], items: [], replies: [], brand: "", link: "", severity: "", date: "" };
      return groups[key];
    }
    var rank = { high: 0, medium: 1, low: 2 };
    (((state.data.alerts || {}).alerts) || []).forEach(function (alert) {
      var keys = evidenceKeys(alert.evidence);
      var key = keys.length === 1 ? keys[0] : "alert:" + alert.id;
      var group = ensure(key);
      group.alerts.push(alert);
      group.brand = group.brand || alert.brand;
      group.link = group.link || ((alert.evidence || [])[0] || "");
      if (!group.severity || (rank[alert.severity] != null && rank[alert.severity] < rank[group.severity])) group.severity = alert.severity;
    });
    (state.data.items || []).forEach(function (item) {
      var key = canonicalKey(item.url);
      if (!key) return;
      if (item.type === "brand" && item.kind === "comment") {
        if (groups[key]) groups[key].replies.push(item);
        return;
      }
      if (!(item.label && (item.label.sentiment === "negative" || item.label.sentiment === "mixed"))) return;
      var group = groups[key];
      if (!group) {
        group = ensure(key);
        group.brand = item.brand;
        group.link = item.url;
        group.severity = severityOf(item);
      }
      group.items.push(item);
      if (!group.date || (item.date && item.date > group.date)) group.date = item.date || group.date;
    });
    var index = itemUrlIndex();
    Object.keys(groups).forEach(function (key) {
      var group = groups[key];
      if (!group.date) {
        group.alerts.forEach(function (alert) {
          var when = alertDate(alert, index);
          if (when && when > group.date) group.date = when;
        });
      }
      group.items.forEach(function (item) {
        if (item.date && item.date > group.date) group.date = item.date;
      });
    });
    return groups;
  }
  function issueKeySet() {
    var set = {};
    var groups = buildIssueGroups();
    Object.keys(groups).forEach(function (key) {
      if (key.indexOf("alert:") === 0) return;
      set[key] = true;
    });
    return set;
  }
  function uniqueLines(lines) {
    var seen = {};
    var out = [];
    lines.forEach(function (line) {
      if (line == null || line === false) return;
      var text = String(line).trim();
      if (!text || seen[text]) return;
      seen[text] = true;
      out.push(text);
    });
    return out;
  }
  function machineTitle(text) {
    return /negative \(|positive \(|\(current,|\(previous,/.test(String(text || ""));
  }
  function alertQuote(group) {
    var i;
    for (i = 0; i < group.alerts.length; i += 1) {
      if (group.alerts[i].quote_th) return { text: group.alerts[i].quote_th, lang: "th" };
    }
    for (i = 0; i < group.items.length; i += 1) {
      var quote = group.items[i].label && group.items[i].label.evidence_quote;
      if (quote) return { text: quote, lang: /[\u0E00-\u0E7F]/.test(quote) ? "th" : "en" };
    }
    for (i = 0; i < group.items.length; i += 1) {
      var title = group.items[i].title || "";
      if (title && !machineTitle(title)) return { text: title, lang: /[\u0E00-\u0E7F]/.test(title) ? "th" : "en" };
    }
    return { text: "", lang: "en" };
  }
  function alertWhy(group, quote) {
    var why = "";
    group.alerts.forEach(function (alert) {
      if (why) return;
      var title = state.lang === "th" && alert.title_th ? alert.title_th : (alert.title_en || "");
      if (!title || machineTitle(title)) return;
      if (alert.translation_en && title.indexOf(alert.translation_en) !== -1) return;
      if (quote && title === quote) return;
      why = title;
    });
    return why;
  }
  function issueCard(group) {
    var urls = [];
    group.alerts.forEach(function (alert) { (alert.evidence || []).forEach(function (url) { urls.push(url); }); });
    if (group.link) urls.push(group.link);
    var sources = filePack(state.data.alerts, urls);
    var quote = alertQuote(group);
    var why = alertWhy(group, quote.text);
    var href = group.link || urls[0] || "";
    var html = '<article class="alert-card">';
    html += '<p class="alert-meta">';
    if (group.severity) html += '<span class="hs">' + esc(t(group.severity) || group.severity) + "</span> ";
    html += (group.date ? whenShort(group.date) : "") + "</p>";
    if (quote.text) html += '<p' + (quote.lang === "th" ? ' lang="th"' : "") + ">" + esc(quote.text) + "</p>";
    if (why) html += "<p>" + esc(why) + "</p>";
    html += '<p class="alert-foot">';
    if (href) html += '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a>";
    if (sources.length) html += sourcesLink(sources);
    html += "</p></article>";
    return html;
  }
  function alertGroups() {
    var groups = buildIssueGroups();
    var rank = { high: 0, medium: 1, low: 2 };
    return Object.keys(groups).map(function (key) { return groups[key]; }).filter(function (group) {
      return group.alerts.length;
    }).sort(function (a, b) {
      var severity = (rank[a.severity] == null ? 9 : rank[a.severity]) - (rank[b.severity] == null ? 9 : rank[b.severity]);
      if (severity) return severity;
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return a.key < b.key ? -1 : 1;
    });
  }
  function complaintOnlyGroups() {
    var groups = buildIssueGroups();
    return Object.keys(groups).map(function (key) { return groups[key]; }).filter(function (group) {
      return !group.alerts.length && group.items.length;
    });
  }
  function alertsByBrand(rows) {
    var order = (state.data.brands || []).map(function (brand) { return brand.id; });
    var html = "";
    order.forEach(function (id) {
      var mine = rows.filter(function (row) { return row.brand === id; });
      if (!mine.length) return;
      var brand = (state.data.brands || []).find(function (item) { return item.id === id; });
      html += '<h3 class="brand-head"><i class="swatch" style="background:' + (brand && brand.color ? brand.color : "#1A1814") + '"></i>' + (brand ? brandLogo(brand) : "") + esc(brand ? brand.name : id) + (brand && brand.us ? ' <span class="us-tag">' + esc(t("us")) + "</span>" : "") + ' <span class="count">' + String(mine.length) + "</span></h3>";
      html += '<div class="alert-grid">' + mine.map(issueCard).join("") + "</div>";
    });
    rows.filter(function (row) { return order.indexOf(row.brand) === -1; }).forEach(function (row) {
      html += issueCard(row);
    });
    return html;
  }
  function renderAttention() {
    var root = document.getElementById("attention");
    if (!root) return;
    var rows = alertGroups();
    var html = "<h2>" + esc(t("alerts_title")) + "</h2>";
    html += "<p class=\"hint\">" + esc(t("alerts_count").replace("{n}", String((((state.data.alerts || {}).alerts) || []).length)).replace("{c}", String(rows.length))) + "</p>";
    if (!rows.length) {
      root.innerHTML = html + "<p>" + nodata() + "</p>";
      return;
    }
    html += alertsByBrand(rows);
    root.innerHTML = html;
  }
  function renderAllAlerts() {
    var root = document.getElementById("all-alerts");
    if (!root) return;
    var rows = alertGroups();
    var raw = (((state.data.alerts || {}).alerts) || []).length;
    var html = "<h2>" + esc(t("alerts_title")) + "</h2>";
    html += "<p>" + esc(t("alerts_count").replace("{n}", String(raw)).replace("{c}", String(rows.length))) + "</p>";
    html += "<p class=\"reading\">" + esc(t("dedupe_note")) + "</p>";
    html += alertsByBrand(rows);
    html += "<h2>" + esc(t("complaints_title")) + "</h2>";
    var complaints = complaintOnlyGroups();
    html += complaints.length ? '<div class="alert-grid">' + complaints.map(issueCard).join("") + "</div>" : "<p>" + nodata() + "</p>";
    root.innerHTML = html;
  }
  function nearestTheme(query, posts) {
    var q = String(query || "").trim().toLowerCase();
    var best = null;
    var bestScore = 0;
    if (q) {
      THEME_DEFS.forEach(function (theme) {
        var score = 0;
        theme.synonyms.concat([theme.id, themeName(theme.id).toLowerCase()]).forEach(function (synonym) {
          var s = String(synonym).toLowerCase();
          if (!s) return;
          if (s === q || q.indexOf(s) !== -1 || (q.length >= 2 && s.indexOf(q) !== -1)) score += s === q ? 5 : 2;
        });
        if (score > bestScore) { best = theme; bestScore = score; }
      });
    }
    if (best) return best;
    var counts = {};
    posts.forEach(function (item) {
      themeIdsOf(item).forEach(function (id) { counts[id] = (counts[id] || 0) + 1; });
    });
    var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })[0];
    return THEME_DEFS.filter(function (theme) { return theme.id === top; })[0] || null;
  }
  function queryPosts(posts, query) {
    var q = String(query || "").trim().toLowerCase();
    if (!q) return [];
    var themeIds = [];
    THEME_DEFS.forEach(function (theme) {
      var hit = theme.synonyms.concat([theme.id, themeName(theme.id)]).some(function (synonym) {
        var s = String(synonym).toLowerCase();
        return s === q || (q.length >= 2 && (s.indexOf(q) !== -1 || q.indexOf(s) !== -1));
      });
      if (hit) themeIds.push(theme.id);
    });
    var wantPresenter = PRESENTER_SYNONYMS.some(function (synonym) {
      var s = String(synonym).toLowerCase();
      return s === q || (q.length >= 2 && (s.indexOf(q) !== -1 || q.indexOf(s) !== -1));
    });
    return posts.filter(function (item) {
      var text = String(item.title || "").toLowerCase();
      if (text.indexOf(q) !== -1) return true;
      if (wantPresenter && isPresenterTag(item)) return true;
      if (!themeIds.length) return false;
      var ids = themeIdsOf(item);
      return themeIds.some(function (id) { return ids.indexOf(id) !== -1; });
    });
  }
  function ideasHtml(theme, n) {
    if (!theme) return "<p>" + esc(t("explorer_none_theme")) + "</p>";
    var bag = THEME_IDEAS[theme.id] || { en: [], th: [] };
    var lines = state.lang === "th" ? bag.th : bag.en;
    var html = "<h3>" + esc(t("explorer_ideas")) + " · " + esc(themeName(theme.id)) + ' <span class="unverified">' + esc(t("unverified")) + "</span></h3>";
    html += "<p>" + esc(t("explorer_hypothesis").replace("{n}", String(n))) + "</p>";
    if (!lines.length) return html + "<p>" + esc(t("explorer_zero_theme")) + "</p>";
    html += "<ul>" + lines.map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("") + "</ul>";
    return html;
  }
  function platformBlocks(groups) {
    var order = ["facebook", "tiktok", "x", "news", "pantip"];
    var html = "";
    order.forEach(function (channel) {
      var themes = groups[channel];
      if (!themes || !themes.length) return;
      html += "<h3>" + platformIcon(channel, channelName(channel)) + esc(channelName(channel)) + "</h3>";
      themes.forEach(function (row) {
        html += '<div class="ex-block"><h3>' + esc(themeName(row.id)) + ' <span class="unverified">' + esc(t("unverified")) + "</span></h3>";
        html += "<p>" + String(row.posts.length) + " " + esc(postsWord(row.posts.length)) + ". " + esc(t("theme_rank")) + " " + engagementHtml(row.sum) + ". " + String(row.sum.n) + " " + esc(t("theme_with_figure")) + ". " + esc(t("theme_left_out")) + "</p>";
        html += '<div class="cw-feed">' + row.examples.map(gridCard).join("") + "</div></div>";
      });
    });
    return html;
  }
  function collectedDay() {
    return String((state.data.meta && state.data.meta.collected_date) || "2026-12-01").slice(0, 10);
  }
  function dateIn(date, start, end) {
    if (!start && !end) return true;
    var day = String(date || "").slice(0, 10);
    if (!day) return false;
    if (start && day < start) return false;
    if (end && day > end) return false;
    return true;
  }
  function daySpan(start, end) {
    var a = String(start).split("-").map(Number);
    var b = String(end).split("-").map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000) + 1;
  }
  function contentBounds() {
    var end = collectedDay();
    if (state.contentRange === "7") return { start: addDays(end, -6), end: end };
    if (state.contentRange === "30") return { start: addDays(end, -29), end: end };
    if (state.contentRange === "all") return { start: "", end: "" };
    return { start: addDays(end, -29), end: end };
  }
  function previousBounds(bounds) {
    if (!bounds.start || !bounds.end) return null;
    var n = daySpan(bounds.start, bounds.end);
    if (!n || n < 1) return null;
    var end = addDays(bounds.start, -1);
    return { start: addDays(end, -(n - 1)), end: end, n: n };
  }
  function rangePhrase(start, end) {
    if (!start && !end) return t("all_dates");
    if (!start || !end) return fmtDate(start || end);
    var a = start.split("-");
    var b = end.split("-");
    var era = state.lang === "th" ? " ค.ศ." : " CE";
    var ma = MONTHS[state.lang][Number(a[1]) - 1];
    var mb = MONTHS[state.lang][Number(b[1]) - 1];
    if (a[0] === b[0] && a[1] === b[1]) return Number(a[2]) + "–" + Number(b[2]) + " " + mb + " " + b[0] + era;
    if (a[0] === b[0]) return Number(a[2]) + " " + ma + "–" + Number(b[2]) + " " + mb + " " + b[0] + era;
    return fmtDate(start) + " – " + fmtDate(end);
  }
  function isOwnedPost(item) {
    return item.kind === "post" && (item.channel === "facebook" || item.channel === "tiktok");
  }
  function passContentFilters(item) {
    if (!state.brands.has(item.brand)) return false;
    if (state.channel !== "all" && item.channel !== state.channel) return false;
    if (!state.types.has(item.type)) return false;
    return true;
  }
  function ownedIn(bounds) {
    return state.data.items.filter(function (item) {
      return isOwnedPost(item) && passContentFilters(item) && dateIn(item.date, bounds.start, bounds.end);
    });
  }
  function fbPartial(brandId) {
    return (state.data.coverage || []).some(function (row) {
      return row.brand === brandId && row.channel === "facebook" && row.status === "partial";
    });
  }
  function topThemes(posts) {
    var counts = {};
    posts.forEach(function (item) {
      themeIdsOf(item).forEach(function (id) { counts[id] = (counts[id] || 0) + 1; });
    });
    return Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a] || a.localeCompare(b);
    }).slice(0, 2).map(function (id) { return { id: id, n: counts[id] }; });
  }
  function topFormat(posts) {
    var counts = {};
    posts.forEach(function (item) {
      var key = item.format || "missing";
      counts[key] = (counts[key] || 0) + 1;
    });
    var best = "";
    var bestN = 0;
    Object.keys(counts).forEach(function (key) {
      if (counts[key] > bestN) { best = key; bestN = counts[key]; }
    });
    if (!best) return "";
    return (best === "missing" ? t("format_missing") : (formatLabel(best) || best)) + " " + String(bestN);
  }
  function signedCount(n) {
    if (n > 0) return "+" + String(n);
    if (n < 0) return "−" + String(Math.abs(n));
    return "0";
  }
  function openContentDrawer(title, posts) {
    var shown = posts.slice(0, 80);
    var html = '<div class="pop-h"><strong>' + esc(title) + '</strong><button type="button" class="ghost" id="pop-close">' + esc(t("close")) + "</button></div>";
    html += "<p>" + String(posts.length) + " " + esc(postsWord(posts.length)) + (posts.length > shown.length ? " · " + esc(t("showing_n").replace("{n}", String(shown.length)).replace("{all}", String(posts.length))) : "") + "</p>";
    if (!posts.length) html += "<p>" + esc(t("thin").replace("{n}", "0")) + "</p>";
    shown.forEach(function (item) {
      html += "<article><p>" + esc(brandName(item.brand)) + " · " + esc(channelName(item.channel)) + " · " + esc(fmtShort(item.date) || t("no_data")) + "</p>";
      if (item.title) html += '<p class="pop-title">' + esc(String(item.title).slice(0, 140)) + "</p>";
      if (item.url) html += '<p><a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(item.url) + "</a></p>";
      html += "<p><span class=\"k\">" + esc(t("collected")) + "</span> " + esc(item.collected_at || "") + "</p></article>";
    });
    var back = document.getElementById("drawer-back");
    pop.className = "src-pop";
    pop.innerHTML = html;
    pop.hidden = false;
    if (back) back.hidden = false;
    pinned = true;
    var close = document.getElementById("pop-close");
    if (close) close.focus();
  }
  function postsForCell(brandId, themeId) {
    return ownedIn(contentBounds()).filter(function (item) {
      if (brandId && item.brand !== brandId) return false;
      if (!themeId) return true;
      return themeIdsOf(item).indexOf(themeId) !== -1;
    });
  }
  function ownedScoped(bounds, brandId) {
    return state.data.items.filter(function (item) {
      if (!isOwnedPost(item)) return false;
      if (brandId && item.brand !== brandId) return false;
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (!state.types.has(item.type)) return false;
      return dateIn(item.date, bounds.start, bounds.end);
    });
  }
  function sumCollected(posts, keys) {
    var sum = 0;
    var any = false;
    posts.forEach(function (item) {
      var n = metricNumber(item, keys);
      if (n == null) return;
      sum += n;
      any = true;
    });
    return any ? String(sum) : "–";
  }
  function viewsPhrase(posts) {
    var sum = 0;
    var any = false;
    var facebook = false;
    posts.forEach(function (item) {
      if (item.channel === "facebook") facebook = true;
      var n = metricNumber(item, ["views"]);
      if (n == null) return;
      sum += n;
      any = true;
    });
    if (!any) return "– " + t("views");
    var text = compactCount(sum) + " " + t("views");
    if (facebook) text += " (" + t("views_partial") + ")";
    return text;
  }
  function summarySide(label, posts) {
    var likes = 0;
    var anyLikes = false;
    posts.forEach(function (item) {
      var n = metricNumber(item, ["likes", "reactions"]);
      if (n == null) return;
      likes += n;
      anyLikes = true;
    });
    var likeText = anyLikes ? compactCount(likes) : "–";
    return label + " " + String(posts.length) + " " + postsWord(posts.length) + " · " + likeText + " " + t("likes") + " · " + viewsPhrase(posts);
  }
  function selectedBrandChip() {
    var ids = (state.data.brands || []).map(function (brand) { return brand.id; });
    var on = ids.filter(function (id) { return state.brands.has(id); });
    if (on.length === ids.length) return "all";
    if (on.length === 1) return on[0];
    return "";
  }
  function rangeHtml() {
    var bounds = contentBounds();
    var brandOn = selectedBrandChip();
    var html = '<section class="content-filters" id="content-filters">';
    html += '<p class="filter-summary" id="filter-summary">' + esc(summarySide(brandName("malee"), ownedScoped(bounds, "malee"))) + " | " + esc(summarySide(t("all"), ownedScoped(bounds, ""))) + "</p>";
    html += '<div class="fg" role="group" aria-label="' + esc(t("filter_date")) + '"><span class="fg-k">' + esc(t("filter_date")) + "</span>";
    [["7", "filter_7"], ["30", "filter_30"], ["all", "filter_all"]].forEach(function (pair) {
      var on = state.contentRange === pair[0];
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-content-range="' + pair[0] + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(t(pair[1])) + "</button>";
    });
    html += '<span class="hint" id="content-dates">' + esc(rangePhrase(bounds.start, bounds.end)) + "</span></div>";
    html += '<div class="fg" role="group" aria-label="' + esc(t("filter_brand")) + '"><span class="fg-k">' + esc(t("filter_brand")) + "</span>";
    html += '<button type="button" class="chip' + (brandOn === "all" ? " on" : "") + '" data-content-brand="all" aria-pressed="' + (brandOn === "all" ? "true" : "false") + '">' + esc(t("all")) + "</button>";
    (state.data.brands || []).forEach(function (brand) {
      var on = brandOn === brand.id;
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-content-brand="' + esc(brand.id) + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(brand.name) + "</button>";
    });
    html += "</div>";
    html += '<div class="fg" role="group" aria-label="' + esc(t("filter_platform")) + '"><span class="fg-k">' + esc(t("filter_platform")) + "</span>";
    [["all", t("all")], ["facebook", channelName("facebook")], ["tiktok", channelName("tiktok")]].forEach(function (pair) {
      var on = state.channel === pair[0];
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-content-platform="' + pair[0] + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(pair[1]) + "</button>";
    });
    html += '<button type="button" class="chip" data-content-platform="instagram" disabled aria-disabled="true">' + esc(channelName("instagram") || "Instagram") + " · " + esc(t("not_collected")) + "</button>";
    var xOn = state.channel === "x";
    html += '<button type="button" class="chip' + (xOn ? " on" : "") + '" data-content-platform="x" aria-pressed="' + (xOn ? "true" : "false") + '">' + esc(channelName("x")) + "</button></div>";
    html += '<p class="hint">' + esc(t("range_note")) + "</p>";
    html += '<div class="theme-box"><label for="theme-q">' + esc(t("explorer_box")) + "</label>";
    html += '<input id="theme-q" type="text" value="' + esc(state.themeQuery || "") + '" placeholder="' + esc(t("explorer_placeholder")) + '"></div></section>';
    return html;
  }
  function focusHtml() {
    var bounds = contentBounds();
    var prev = previousBounds(bounds);
    var posts = ownedIn(bounds);
    var prevPosts = prev ? ownedIn(prev) : [];
    var prevKnown = !!(prev && state.data.items.some(function (item) { return isOwnedPost(item) && dateIn(item.date, prev.start, prev.end); }));
    var html = '<section id="focus-strip"><h2>' + esc(t("focus_title")) + "</h2>";
    html += '<p class="hint">' + esc(t("focus_change_note")) + "</p>";
    html += '<div class="focus-row">';
    state.data.brands.forEach(function (brand) {
      var mine = posts.filter(function (item) { return item.brand === brand.id; });
      var fb = mine.filter(function (item) { return item.channel === "facebook"; }).length;
      var tt = mine.filter(function (item) { return item.channel === "tiktok"; }).length;
      var themes = topThemes(mine);
      html += '<article class="focus-card" data-brand="' + esc(brand.id) + '" data-total="' + String(mine.length) + '" style="border-top-color:' + esc(brand.color || "#1A1814") + '">';
      html += '<div class="bhead">' + brandLogo(brand) + "<strong>" + esc(brand.name) + "</strong>" + (brand.us ? '<span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</div>";
      if (!mine.length) {
        html += "<p>" + esc(t("focus_zero")) + "</p>";
        if (fbPartial(brand.id)) html += '<p class="hint">' + esc(t("focus_partial")) + "</p>";
      } else {
        html += "<p><strong>" + String(mine.length) + "</strong> " + esc(postsWord(mine.length)) + "</p>";
      }
      html += '<p class="hint"><span data-plat="facebook" data-n="' + String(fb) + '">' + esc(channelName("facebook")) + " " + String(fb) + '</span> · <span data-plat="tiktok" data-n="' + String(tt) + '">' + esc(channelName("tiktok")) + " " + String(tt) + "</span></p>";
      if (mine.length && themes.length) {
        html += "<p>" + themes.map(function (theme) {
          return '<button type="button" class="gap-num" data-focus-theme="' + esc(brand.id + "|" + theme.id) + '">' + esc(themeName(theme.id)) + " " + String(theme.n) + "</button>";
        }).join(" · ") + ' <span class="unverified">' + esc(t("unverified")) + "</span></p>";
      } else if (mine.length) {
        html += "<p>" + esc(t("thin").replace("{n}", String(mine.length))) + "</p>";
      }
      if (mine.length) {
        var format = topFormat(mine);
        if (format) html += "<p>" + esc(format) + "</p>";
      }
      if (prev && prevKnown) {
        var before = prevPosts.filter(function (item) { return item.brand === brand.id; }).length;
        var diff = mine.length - before;
        var tone = brand.us ? (diff < 0 ? "down" : diff > 0 ? "up" : "flat") : "flat";
        var arrow = diff < 0 ? "▼ " : diff > 0 ? "▲ " : "";
        var word = diff < 0 ? t("word_down") : diff > 0 ? t("word_up") : t("word_flat");
        html += '<p><span class="delta ' + tone + '">' + arrow + esc(signedCount(diff)) + " " + esc(word) + "</span> <span class=\"hint\">" + esc(t("focus_vs").replace("{n}", String(prev.n))) + "</span></p>";
      } else if (prev) {
        html += "<p>" + esc(t("thin").replace("{n}", "0")) + "</p>";
      }
      html += "</article>";
    });
    html += "</div></section>";
    return html;
  }
  function gapMarker(maleeN, rivalHits, anyRival, allow) {
    if (!allow) return "";
    if (maleeN === 0 && rivalHits >= GAP.themeRivals) return t("gap_marker").replace("{n}", String(rivalHits));
    if (maleeN > 0 && !anyRival) return t("gap_only");
    return "";
  }
  function countTable(title, rows, posts, allow, rivalPostN, withShare) {
    var brands = state.data.brands;
    var max = 1;
    rows.forEach(function (row) {
      brands.forEach(function (brand) {
        var n = posts.filter(function (item) { return item.brand === brand.id && row.pick(item); }).length;
        if (n > max) max = n;
      });
    });
    var html = '<h3>' + esc(title) + ' <span class="unverified">' + esc(t("unverified")) + "</span></h3>";
    if (!allow) html += '<p class="gap-banner">' + esc(t("gap_banner").replace("{n}", String(rivalPostN))) + "</p>";
    html += '<div class="table-scroll"><table class="month-table"><thead><tr><th>' + esc(t("brand")) + "</th>";
    brands.forEach(function (brand) { html += "<th>" + esc(brand.name) + "</th>"; });
    html += "<th>" + esc(t("gap_vs")) + "</th></tr></thead><tbody>";
    rows.forEach(function (row) {
      var counts = {};
      var rowTotal = 0;
      brands.forEach(function (brand) {
        counts[brand.id] = posts.filter(function (item) { return item.brand === brand.id && row.pick(item); }).length;
        rowTotal += counts[brand.id];
      });
      var rivals = brands.filter(function (brand) { return !brand.us; });
      var maleeN = counts.malee || 0;
      var rivalHits = rivals.filter(function (brand) { return counts[brand.id] >= GAP.themePosts; }).length;
      var anyRival = rivals.some(function (brand) { return counts[brand.id] > 0; });
      var marker = gapMarker(maleeN, rivalHits, anyRival, allow);
      html += '<tr data-row-total="' + String(rowTotal) + '"><th>' + esc(row.label) + "</th>";
      brands.forEach(function (brand) {
        var n = counts[brand.id];
        var alpha = n ? (0.08 + 0.32 * (n / max)) : 0;
        var share = "";
        if (withShare) {
          var ownTotal = posts.filter(function (item) { return item.brand === brand.id; }).length;
          if (ownTotal > 0) share = ' <span class="share">' + String(Math.round(100 * n / ownTotal)) + "%</span>";
        }
        html += '<td' + (alpha ? ' style="background:rgba(26,24,20,' + alpha.toFixed(3) + ')"' : "") + '><button type="button" class="gap-num" data-gap="' + esc(row.id + "|" + brand.id) + '" data-n="' + String(n) + '">' + String(n) + "</button>" + share + "</td>";
      });
      html += "<td>" + (marker ? '<button type="button" class="gap-marker" data-gap-marker="' + esc(row.id) + '">' + esc(marker) + "</button>" : "") + "</td></tr>";
    });
    html += "</tbody></table></div>";
    return html;
  }
  function gapHtml() {
    var posts = ownedIn(contentBounds());
    var rivals = state.data.brands.filter(function (brand) { return !brand.us; });
    var ready = rivals.filter(function (brand) {
      return posts.filter(function (item) { return item.brand === brand.id; }).length >= GAP.samplePosts;
    }).length;
    var allow = ready >= GAP.sampleRivals;
    var rivalPostN = posts.filter(function (item) { return !state.data.brands.some(function (brand) { return brand.us && brand.id === item.brand; }); }).length;
    var themes = THEME_DEFS.map(function (theme) {
      return { id: theme.id, label: themeName(theme.id), pick: function (item) { return themeIdsOf(item).indexOf(theme.id) !== -1; } };
    });
    var formats = ["photo", "video", "album", "carousel", "text"].map(function (id) {
      return { id: "fmt-" + id, label: formatLabel(id), pick: function (item) { return item.format === id; } };
    });
    var missing = posts.filter(function (item) { return !item.format; }).length;
    if (missing) formats.push({ id: "fmt-missing", label: t("format_missing"), pick: function (item) { return !item.format; } });
    var html = '<section id="gap-table"><h2>' + esc(t("gap_title")) + "</h2>";
    html += '<div id="gap-themes" data-gaps="' + (allow ? "on" : "off") + '">' + countTable(t("explorer_themes"), themes, posts, allow, rivalPostN, true) + "</div>";
    var maleePosts = posts.filter(function (item) { return item.brand === "malee"; }).length;
    if (maleePosts < 10) {
      var lowLine = t("malee_low").replace("{n}", String(maleePosts));
      if (state.lang === "en" && maleePosts === 1) lowLine = lowLine.replace("1 posts", "1 post");
      html += '<p class="hint" id="malee-low">' + esc(lowLine) + "</p>";
    }
    html += '<div id="gap-formats">' + countTable(t("format_table"), formats, posts, allow, rivalPostN) + "</div>";
    html += '<p class="hint">' + esc(t("window_caption").replace("{w}", rangePhrase(contentBounds().start, contentBounds().end))) + "</p>";
    html += '<p class="hint">' + esc(t("gap_rule")) + ' <span class="unverified">' + esc(t("unverified")) + "</span></p></section>";
    return html;
  }
  function praiseBucket(rows) {
    var topicCount = {};
    PRAISE_TOPICS.forEach(function (pair) { topicCount[pair[0]] = 0; });
    var listed = 0;
    var other = 0;
    rows.forEach(function (item) {
      var topics = (item.label && item.label.topics) || [];
      var any = false;
      PRAISE_TOPICS.forEach(function (pair) {
        if (topics.indexOf(pair[0]) !== -1) {
          topicCount[pair[0]] += 1;
          any = true;
        }
      });
      if (any) listed += 1;
      else other += 1;
    });
    return { total: rows.length, listed: listed, other: other, topics: topicCount };
  }
  function praiseTable(title, groups, kind) {
    var html = "<h3>" + esc(title) + "</h3>";
    html += '<div class="table-scroll"><table class="praise-table"><thead><tr><th></th>';
    state.data.brands.forEach(function (brand) {
      html += '<th style="box-shadow:inset 0 -3px 0 ' + esc(brand.color || "#1A1814") + '">' + brandLogo(brand) + " " + esc(brand.name) + "</th>";
    });
    html += "</tr></thead><tbody>";
    function cells(read, tint) {
      var row = "";
      state.data.brands.forEach(function (brand) {
        var bucket = groups[brand.id];
        var n = read(bucket);
        var mark = tint && brand.us && n > 0 ? " praise-own-neg" : "";
        row += '<td class="' + mark + '">' + String(n) + "</td>";
      });
      return row;
    }
    html += "<tr><th>" + esc(kind === "pos" ? t("praise_pos") : t("praise_neg")) + "</th>";
    state.data.brands.forEach(function (brand) {
      var bucket = groups[brand.id];
      var tint = kind === "neg" && brand.us && bucket.total > 0 ? " praise-own-neg" : "";
      html += '<td class="' + tint + '"><span data-total="' + String(bucket.total) + '" data-listed="' + String(bucket.listed) + '" data-other="' + String(bucket.other) + '">' + String(bucket.total) + "</span>";
      if (bucket.total) html += ' <button type="button" class="gap-num" data-praise="' + esc(brand.id + "|" + kind) + '">' + esc(t("evidence")) + "</button>";
      html += "</td>";
    });
    html += "</tr>";
    PRAISE_TOPICS.forEach(function (pair) {
      html += "<tr><th>" + esc(t(pair[1])) + "</th>" + cells(function (bucket) { return bucket.topics[pair[0]]; }, kind === "neg") + "</tr>";
    });
    html += "<tr><th>" + esc(t("praise_other")) + "</th>" + cells(function (bucket) { return bucket.other; }, kind === "neg") + "</tr>";
    html += "</tbody></table></div>";
    return html;
  }
  function praiseHtml() {
    var rows = state.data.items.filter(function (item) {
      return item.label && (item.label.window || item.window) === "current" && state.brands.has(item.brand);
    });
    var posGroups = {};
    var negGroups = {};
    var presenter = {};
    state.data.brands.forEach(function (brand) {
      var mine = rows.filter(function (item) { return item.brand === brand.id; });
      posGroups[brand.id] = praiseBucket(mine.filter(function (item) { return item.label.sentiment === "positive" && !item.label.presenter_only; }));
      negGroups[brand.id] = praiseBucket(mine.filter(function (item) { return item.label.sentiment === "negative"; }));
      presenter[brand.id] = mine.filter(function (item) { return item.label.sentiment === "positive" && item.label.presenter_only; }).length;
    });
    var html = '<section id="praise-block"><h2>' + esc(t("praise_title")) + "</h2>";
    html += '<p class="hint">' + esc(t("praise_window")) + "</p>";
    html += '<p class="hint">' + esc(t("praise_rule")) + "</p>";
    html += praiseTable(t("praise_people"), posGroups, "pos");
    html += praiseTable(t("praise_complain"), negGroups, "neg");
    html += "<h3>" + esc(t("praise_presenter")) + "</h3>";
    html += '<div class="table-scroll"><table class="praise-table"><thead><tr><th></th>';
    state.data.brands.forEach(function (brand) {
      html += '<th style="box-shadow:inset 0 -3px 0 ' + esc(brand.color || "#1A1814") + '">' + brandLogo(brand) + " " + esc(brand.name) + "</th>";
    });
    html += "</tr></thead><tbody><tr><th>" + esc(t("praise_presenter")) + "</th>";
    state.data.brands.forEach(function (brand) { html += "<td>" + String(presenter[brand.id]) + "</td>"; });
    html += "</tr></tbody></table></div></section>";
    return html;
  }
  function gapThemeIds(posts) {
    var rivals = (state.data.brands || []).filter(function (brand) { return !brand.us; });
    var ready = rivals.filter(function (brand) {
      return posts.filter(function (item) { return item.brand === brand.id; }).length >= GAP.samplePosts;
    }).length;
    if (ready < GAP.sampleRivals) return [];
    return THEME_DEFS.filter(function (theme) {
      var maleeN = posts.filter(function (item) { return item.brand === "malee" && themeIdsOf(item).indexOf(theme.id) !== -1; }).length;
      var hits = rivals.filter(function (brand) {
        return posts.filter(function (item) { return item.brand === brand.id && themeIdsOf(item).indexOf(theme.id) !== -1; }).length >= GAP.themePosts;
      }).length;
      return maleeN === 0 && hits >= GAP.themeRivals;
    }).map(function (theme) { return theme.id; });
  }
  function themePickerHtml(ownedPosts, grouped, searched) {
    var selected = state.themeOn || [];
    var bounds = contentBounds();
    var html = '<section id="theme-picker"><h2>' + esc(t("theme_pick")) + "</h2>";
    html += '<p class="hint">' + esc(t("window_caption").replace("{w}", rangePhrase(bounds.start, bounds.end))) + "</p>";
    html += '<div class="theme-box"><label for="theme-q">' + esc(t("explorer_box")) + "</label>";
    html += '<input id="theme-q" type="text" value="' + esc(state.themeQuery || "") + '" placeholder="' + esc(t("explorer_placeholder")) + '"></div>';
    html += '<p class="hint" id="theme-hint">' + esc(t("theme_hint")) + "</p>";
    html += '<div class="chips" role="group">';
    gapThemeIds(ownedPosts).forEach(function (id) {
      var on = selected.indexOf(id) !== -1;
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-theme-id="' + esc(id) + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(t("gap_themes")) + " · " + esc(themeName(id)) + "</button>";
    });
    THEME_DEFS.forEach(function (def) {
      var count = (searched || []).filter(function (item) { return themeIdsOf(item).indexOf(def.id) !== -1; }).length;
      var on = selected.indexOf(def.id) !== -1;
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-theme-id="' + esc(def.id) + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(themeName(def.id)) + " " + String(count) + "</button>";
    });
    html += "</div>";
    if (!selected.length) html += '<p class="hint">' + esc(t("theme_none")) + "</p>";
    selected.forEach(function (id) {
      var mine = ownedPosts.filter(function (item) { return themeIdsOf(item).indexOf(id) !== -1; });
      html += '<section class="theme-block" id="theme-block-' + esc(id) + '"><h3>' + esc(themeName(id)) + "</h3>";
      html += countTable(themeName(id), [{ id: id, label: themeName(id), pick: function (item) { return themeIdsOf(item).indexOf(id) !== -1; } }], ownedPosts, true, ownedPosts.length, true);
      if (mine.length) html += '<div class="cw-feed">' + mine.slice(0, 3).map(gridCard).join("") + "</div>";
      html += '<button type="button" data-show-theme="' + esc(id) + '">' + esc(showAllPhrase(mine.length)) + "</button></section>";
    });
    html += '<details id="full-theme-table"><summary class="toggle" aria-expanded="false">' + esc(t("show_full_table")) + "</summary>" + platformBlocks(grouped) + "</details></section>";
    return html;
  }
  function renderExplorer() {
    var root = document.getElementById("explorer");
    if (!root) return;
    var posts = explorerPosts();
    var byTheme = {};
    var unclassified = 0;
    THEME_DEFS.forEach(function (theme) { byTheme[theme.id] = []; });
    posts.forEach(function (item) {
      var ids = themeIdsOf(item);
      if (!ids.length) { unclassified += 1; return; }
      ids.forEach(function (id) { byTheme[id].push(item); });
    });
    var grouped = {};
    ["facebook", "tiktok", "x", "news", "pantip"].forEach(function (channel) {
      var rows = [];
      THEME_DEFS.forEach(function (theme) {
        var mine = byTheme[theme.id].filter(function (item) { return item.channel === channel; });
        if (!mine.length) return;
        var sum = sumEngagement(mine);
        var examples = mine.slice().sort(function (a, b) {
          var left = engagementOf(a);
          var right = engagementOf(b);
          return Number(right ? right.display : -1) - Number(left ? left.display : -1);
        }).slice(0, 2);
        rows.push({ id: theme.id, posts: mine, sum: sum, examples: examples, rank: Number(sum.total || 0) });
      });
      rows.sort(function (a, b) { return b.rank - a.rank || b.posts.length - a.posts.length; });
      grouped[channel] = rows;
    });
    var query = state.themeQuery || "";
    var searched = query.trim() ? queryPosts(posts, query) : posts;
    var selected = state.themeOn || [];
    var filtered = searched.filter(function (item) {
      if (state.presenterTag && !isPresenterTag(item)) return false;
      if (!selected.length) return true;
      var ids = themeIdsOf(item);
      return selected.some(function (id) { return ids.indexOf(id) !== -1; });
    });
    var theme = nearestTheme(query, filtered);
    function byEngagement(list) {
      return list.slice().sort(function (a, b) {
        var left = engagementOf(a);
        var right = engagementOf(b);
        return Number(right ? right.display : -1) - Number(left ? left.display : -1);
      });
    }
    var ownedFeed = sortFeed(filtered.filter(isOwnedPost));
    var html = '<p class="hint" id="counts-differ">' + esc(t("counts_differ")) + "</p>";
    html += focusHtml();
    html += topStrip(ownedFeed);
    html += gapHtml();
    html += themePickerHtml(ownedFeed, grouped, searched);
    html += drillHtml("posts");
    html += '<details id="praise-wrap"><summary class="toggle" aria-expanded="false">' + esc(t("praise_title") || "Praise") + "</summary>" + praiseHtml() + "</details>";
    html += feedBlock(ownedFeed);
    root.innerHTML = html;
    fitCaptions();
    if (state.scrollAnalysis) {
      reveal(document.getElementById("cw-top-detail"));
      state.scrollAnalysis = false;
    }
  }
  function fitCaptions() {
    document.querySelectorAll(".cw-feed .cw-cap").forEach(function (el) {
      var button = el.parentElement && el.parentElement.querySelector(".cw-more");
      if (!button) return;
      if (el.classList.contains("open")) { button.hidden = false; return; }
      button.hidden = el.scrollHeight <= el.clientHeight + 2;
    });
  }
  function renderThemeRules() {
    var root = document.getElementById("theme-rules");
    if (!root) return;
    var html = "<h2>" + esc(t("notes_rules")) + "</h2>";
    html += "<p class=\"reading\">" + esc(t("explorer_hint")) + "</p>";
    html += "<p class=\"reading\">" + esc(t("explorer_keyword")) + ' <span class="unverified">' + esc(t("unverified")) + "</span>. " + esc(t("theme_left_out")) + " " + esc(t("formula_lead")) + ": views × 0.01 + likes or reactions + comments × 2 + shares. " + esc(t("top_keep")) + "</p>";
    html += "<ul>";
    html += "<li><strong>" + esc(t("tag_presenter")) + "</strong> " + esc(PRESENTER_RE.source) + "; type fan; presenter flag. " + esc(PRESENTER_SYNONYMS.join(", ")) + "</li>";
    THEME_DEFS.forEach(function (theme) {
      html += "<li><strong>" + esc(themeName(theme.id)) + "</strong> " + esc(theme.re.source) + ". " + esc(theme.synonyms.join(", ")) + (theme.residual ? " " + esc(t("product_general_rule")) : "") + "</li>";
    });
    html += "<li>" + esc(t("dedupe_note")) + "</li>";
    html += "<li>" + esc(fillCutoff("heat_rule")) + ' <span class="unverified">' + esc(t("unverified")) + "</span></li>";
    html += "</ul>";
    root.innerHTML = html;
  }

  function activityBag(brand, windowName) {
    const file = ((state.data.recommendations || {}).activity_by_brand) || {};
    return (file[brand] || {})[windowName] || {};
  }
  function windowPosts(brand, channel, windowName) {
    return state.data.items.filter(function (item) {
      if (item.kind !== "post" || item.brand !== brand || item.channel !== channel) return false;
      if ((item.window || "") !== windowName) return false;
      if (channel === "x" && item.official) return false;
      return true;
    });
  }
  function storedCount(brand, channel, windowName, field) {
    const stored = activityBag(brand, windowName)[field];
    if (stored == null || stored === "") return nodata();
    const rows = windowPosts(brand, channel, windowName);
    if (Number(stored) === rows.length && rows.length) {
      const sources = rows.map(postSource).filter(goodSource);
      if (sources.length === rows.length) return metric({ display: String(stored), sources: sources });
    }
    if (Number(stored) === 0 && !rows.length) {
      const source = accountSource(brand, channel, "0 " + field + " stored for the " + windowName + " window");
      if (source && goodSource(source)) return metric({ display: "0", sources: [source] });
    }
    const rec = ((state.data.recommendations || {}).recommendations || []).find(function (row) { return row.id === "brand-share-of-voice"; });
    const sources = filePack(state.data.recommendations, rec ? rec.evidence : []);
    if (!sources.length) return esc(String(stored)) + ' <span class="unverified">' + esc(t("unverified")) + "</span>";
    return metric({ display: String(stored), sources: sources });
  }
  function storedPlain(brand, windowName, field, recId) {
    const stored = activityBag(brand, windowName)[field];
    if (stored == null || stored === "") return nodata();
    const rec = ((state.data.recommendations || {}).recommendations || []).find(function (row) { return row.id === recId; });
    const sources = filePack(state.data.recommendations, rec ? rec.evidence : []);
    if (!sources.length) return esc(String(stored));
    return metric({ display: String(stored), sources: sources });
  }
  function fillHtml(key, map) {
    return esc(t(key)).replace(/\{(\w+)\}/g, function (_match, name) {
      return map[name] == null ? "" : map[name];
    });
  }
  function clearOverviewCharts() {
    (state.overviewCharts || []).forEach(function (chart) { chart.destroy(); });
    state.overviewCharts = [];
  }
  function overviewChart(canvas, labels, datasets, yTitle, showLegend) {
    if (!canvas || typeof Chart === "undefined") return;
    registerChartTips();
    const chart = new Chart(canvas, {
      type: "bar",
      data: { labels: labels, datasets: datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { display: !!showLegend, position: "bottom", labels: { color: "#1A1814", boxWidth: 12, font: { size: 14 } } },
          tooltip: { enabled: true, displayColors: false, padding: 6, caretSize: 4, cornerRadius: 0, backgroundColor: "#1A1814", titleColor: "#F6F4EF", bodyColor: "#F6F4EF" }
        },
        scales: {
          x: { ticks: { color: "#1A1814", font: { size: 14 }, maxRotation: 0 } },
          y: {
            beginAtZero: true,
            ticks: { precision: 0, color: "#1A1814", font: { size: 14 } },
            title: { display: true, text: yTitle, color: "#1A1814", font: { size: 14 } }
          }
        }
      }
    });
    state.overviewCharts.push(chart);
  }
  function brandSeries(valuesFor) {
    return state.data.brands.map(function (brand) {
      return {
        label: brand.name + (brand.us ? " (" + t("us") + ")" : ""),
        data: valuesFor(brand),
        backgroundColor: brand.color,
        borderColor: "#1A1814",
        borderWidth: brand.us ? 2 : 1,
        maxBarThickness: 36
      };
    });
  }
  function renderLegend() {
    const root = document.getElementById("legend");
    if (!root) return;
    let html = '<ul class="legend">';
    state.data.brands.forEach(function (brand) {
      html += "<li>" + brandLogo(brand) + '<i class="sw" style="background:' + esc(brand.color) + '"></i><span>' + esc(brand.name) + "</span>" +
        (brand.us ? '<span class="us-tag">' + esc(t("us")) + "</span>" : "") + "</li>";
    });
    html += '</ul><p class="legend-note"><span class="delta up">▲ + ' + esc(t("word_up")) + '</span><span class="delta down">▼ − ' + esc(t("word_down")) + "</span><span>" + esc(t("legend_status")) + "</span></p>";
    root.innerHTML = html;
  }
  function renderWhat() {
    const meta = state.data.meta || {};
    const win = (meta.windows || {}).current || {};
    const label = state.lang === "th" ? (win.label_th || "") : (win.label_en || "");
    const era = state.lang === "th" ? " ค.ศ." : " CE";
    const el = document.getElementById("what");
    if (el) {
      el.textContent = [t("eyebrow"), label + era, t("collected") + " " + fmtDate(meta.collected_date), meta.timezone || ""].filter(Boolean).join(" · ");
    }
  }
  function renderFilterBadge() {
    const defaults = (state.data.meta || {}).defaults || {};
    let n = 0;
    if (state.brands.size !== state.data.brands.length) n += 1;
    if (state.channel !== "all") n += 1;
    if ((state.from || "") !== (defaults.date_from || "") || (state.to || "") !== (defaults.date_to || "")) n += 1;
    if (state.types.size !== state.data.types.length) n += 1;
    if (!!state.presenter !== (defaults.include_presenter !== false)) n += 1;
    if (!!state.praise !== (defaults.include_praise !== false)) n += 1;
    const badge = document.getElementById("filter-badge");
    if (!badge) return;
    badge.hidden = n === 0;
    badge.textContent = String(n);
  }
  function renderVerdicts() {
    const root = document.getElementById("verdicts");
    if (!root || typeof Chart === "undefined") return;
    clearOverviewCharts();
    const names = state.data.brands.map(function (brand) { return brand.name; });
    const fbNow = state.data.brands.map(function (brand) { return activityBag(brand.id, "current").fb_posts; });
    const maleeFb = storedCount("malee", "facebook", "current", "fb_posts");
    const tipcoFb = storedCount("tipco", "facebook", "current", "fb_posts");
    const cocoEng = storedPlain("cocomax", "current", "fb_engagement", "brand-share-of-voice");
    const maleeEng = storedPlain("malee", "current", "fb_engagement", "brand-share-of-voice");
    const maleePrev = storedCount("malee", "facebook", "previous", "fb_posts");
    const cocoFb = storedCount("cocomax", "facebook", "current", "fb_posts");
    const ifFb = storedCount("if", "facebook", "current", "fb_posts");
    const maleeTt = storedCount("malee", "tiktok", "current", "tiktok_posts");
    const tipcoTt = storedCount("tipco", "tiktok", "current", "tiktok_posts");
    const tipcoViews = storedPlain("tipco", "current", "tiktok_views", "brand-share-of-voice");
    const models = fixedScoreModels();
    const maleeModel = models.filter(function (row) { return row.brand.us; })[0];
    const ranked = models.filter(function (row) { return row.headline && row.headline.score != null; })
      .slice().sort(function (a, b) { return b.headline.score - a.headline.score; });
    const leader = ranked[0];
    let html = "";
    html += '<article class="verdict"><div class="reading"><div class="verdict-box flat"><h2>' + esc(t("v1_title")) + "</h2>" +
      '<p><button type="button" data-verdict="1">' + esc(t("show_list")) + "</button></p>" +
      '<p class="keyline">' + tipcoFb + " " + esc(postsWord(tipcoFb)) + " · " + esc(brandName("tipco")) + " / " + maleeFb + " " + esc(postsWord(maleeFb)) + " · " + esc(brandName("malee")) + "</p></div>" +
      "<ul><li>" + fillHtml("v1_find", { tipco: tipcoFb, malee: maleeFb }) + "</li>" +
      "<li>" + fillHtml("v1_why", { coco: cocoEng, maleeEng: maleeEng }) + "</li>" +
      "<li>" + esc(t("v1_act")) + "</li></ul>" +
      '<p><a href="#posts" data-goto="posts" data-goto-id="explorer">' + esc(t("see_evidence")) + "</a></p>" +
      '<p class="fixed-note">' + esc(t("filters_fixed")) + "</p></div></article>";
    html += '<article class="verdict"><div class="reading"><div class="verdict-box flat"><h2>' + esc(t("v2_title")) + "</h2>" +
      '<p><button type="button" data-verdict="2">' + esc(t("show_list")) + "</button></p>" +
      '<p class="keyline">' + maleeFb + " " + esc(t("now_word")) + " · " + maleePrev + " " + esc(t("in_october")) + "</p></div>" +
      "<ul><li>" + fillHtml("v2_find", { now: maleeFb, prev: maleePrev }) + "</li>" +
      "<li>" + fillHtml("v2_why", { tipco: tipcoFb, coco: cocoFb, ifn: ifFb }) + "</li>" +
      "<li>" + esc(t("v2_act")) + "</li></ul>" +
      '<p><a href="#scores" data-goto="scores" data-goto-id="weekly-posts">' + esc(t("see_evidence")) + "</a></p>" +
      '<p class="fixed-note">' + esc(t("filters_fixed")) + "</p></div></article>";
    html += '<article class="verdict"><div class="reading"><div class="verdict-box flat"><h2>' + esc(t("v3_title")) + "</h2>" +
      '<p><button type="button" data-verdict="3">' + esc(t("show_list")) + "</button></p>" +
      '<p class="keyline">' + maleeTt + " " + esc(postsWord(maleeTt)) + " · TikTok / " + tipcoTt + "</p></div>" +
      "<ul><li>" + fillHtml("v3_find", { tt: maleeTt, tipcoTt: tipcoTt, tipcoFb: tipcoFb }) + "</li>" +
      "<li>" + fillHtml("v3_why", { views: tipcoViews }) + "</li>" +
      "<li>" + esc(t("v3_act")) + "</li></ul>" +
      '<p><a href="#scores" data-goto="scores" data-goto-id="month-board">' + esc(t("see_evidence")) + "</a></p>" +
      '<p class="fixed-note">' + esc(t("filters_fixed")) + "</p></div></article>";
    const scoreHtml = maleeModel ? scoreButton(maleeModel.headline, "malee", activeMode() === "without" ? "nofan" : "all") : nodata();
    const deltaHtml = maleeModel && maleeModel.part ? (function () {
      var part = maleeModel.part;
      var arrow = part.diff < 0 ? "▼ " : part.diff > 0 ? "▲ " : "";
      var word = part.diff < 0 ? t("word_down") : part.diff > 0 ? t("word_up") : t("word_flat");
      var star = part.low ? ' <span class="star" title="' + esc(t("indicative")) + '">*</span>' : "";
      var flag = part.low ? ' <span class="unverified">' + esc(t("unverified")) + "</span>" : "";
      return arrow + metric({ display: part.shown, sources: part.sources }) + " " + esc(word) + star + flag;
    })() : nodata();
    const prevScore = maleeModel && maleeModel.prev && maleeModel.prev.score != null ? scoreButton(maleeModel.prev, "malee", "prev") : nodata();
    const highHtml = leader ? scoreButton(leader.headline, leader.brand.id, "high") : nodata();
    var verdictTone = maleeModel && maleeModel.part && maleeModel.part.diff < 0 ? "down" : maleeModel && maleeModel.part && maleeModel.part.diff > 0 ? "up" : "flat";
    html += '<details id="verdict-4-more"><summary class="toggle" aria-expanded="false">' + esc(t("more_detail")) + "</summary>";
    html += '<article class="verdict"><div class="reading"><div class="verdict-box ' + verdictTone + '"><h2>' + briefingHtml(models) + "</h2>" +
      '<p><button type="button" data-verdict="4">' + esc(t("show_list")) + "</button></p>" +
      '<p class="keyline">' + scoreHtml + " " + deltaHtml + "</p></div>" +
      "<ul><li>" + fillHtml("v4_find", { score: scoreHtml, prev: prevScore }) + "</li>" +
      "<li>" + fillHtml("v4_why", { name: leader ? esc(leader.brand.name) : "", high: highHtml }) + "</li>" +
      "<li>" + esc(t("v4_act")) + "</li></ul>" +
      '<p><a href="#scores" data-goto="scores" data-goto-id="score-sentiment">' + esc(t("see_evidence")) + "</a></p>" +
      '<p class="fixed-note">' + esc(t("filters_fixed")) + "</p></div></article></details>";
    html += drillHtml("overview");
    root.innerHTML = html;
  }
  function unlabelledCommentCount() {
    return (state.data.items || []).filter(function (item) {
      return item.kind === "comment" && item.channel === "facebook" && !item.label;
    }).length;
  }
  function renderQa() {
    const root = document.getElementById("qa");
    if (!root) return;
    const caveatTh = [
      "ตัวอย่างคอมเมนต์เฟซบุ๊กถูกจำกัดที่ประมาณ 10 รายการต่อโพสต์ และเฉพาะโพสต์ใน fb_posts.csv ดังนั้นปริมาณคอมเมนต์เฟซบุ๊กเป็นตัวอย่าง ไม่ใช่ยอดทั้งหมด",
      "ปริมาณ X ของมาลีน้อย (ช่วงนี้ 16 ช่วงก่อน 29) การเปลี่ยนความรู้สึกสุทธิบนฐานนี้ไม่มีนัยสำคัญทางสถิติ",
      "เฟซบุ๊กช่วงก่อนของ Tipco Health Society และโคโค่แม็กเก็บได้บางส่วน (ฟีดตั้งแต่วันที่ 27 ต.ค. และ 20 ต.ค.) ดังนั้นตัวอย่างคอมเมนต์ช่วงก่อนจึงบางกว่า"
    ];
    const bag = ((state.data.recommendations || {}).activity_by_brand) || {};
    const partials = [];
    Object.keys(bag).forEach(function (id) {
      const text = ((bag[id] || {}).previous || {}).fb_coverage;
      if (text) partials.push(brandName(id) + ": " + text);
    });
    let html = "<h2>" + esc(t("qa_title")) + "</h2>";
    html += agreementBar();
    html += '<details><summary class="toggle" aria-expanded="false">' + esc(t("how_adds")) + "</summary>";
    html += "<p class=\"reading\">" + esc(t("score_rule")) + "</p>";
    (state.data.brands || []).forEach(function (brand) {
      var rows = windowRows(activeMode(), "current").filter(function (item) { return item.brand === brand.id; });
      html += "<h3>" + esc(brand.name) + "</h3>" + addsLine(rows);
    });
    html += "</details>";
    html += "<h3>" + esc(t("month_title")) + "</h3><p class=\"reading\">" + esc(fillCutoff("heat_rule")) + ' <span class="unverified">' + esc(t("unverified")) + "</span></p>";
    html += "<p class=\"reading\">" + esc(t("gap_rule")) + ' <span class="unverified">' + esc(t("unverified")) + "</span></p>";
    html += "<p class=\"reading\">" + esc(t("window_truth")) + "</p>";
    var unlabelled = unlabelledCommentCount();
    if (unlabelled) html += "<p class=\"reading\">" + esc(t("unlabelled_note").replace("{n}", String(unlabelled))) + ' <span class="unverified">' + esc(t("unverified")) + "</span></p>";
    html += "<p class=\"reading\">" + esc(t("labels_new_note")) + "</p>";
    html += "<p class=\"reading\">" + esc(t("thumbs_note")) + "</p>";
    html += "<p class=\"reading\">" + esc(t("caption_limit")) + "</p>";
    html += "<p class=\"reading\">" + esc(t("dedupe_note")) + "</p>";
    html += "<h3>" + esc(t("derived_title")) + '</h3><p class="prose reading">' + esc(t("derived_body")) + "</p>";
    html += "<h3>" + esc(t("partial_title")) + '</h3><p class="prose reading">' + esc(t("partial_intro")) + "</p>";
    if (partials.length) html += "<ul class=\"reading\">" + partials.map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("") + "</ul>";
    html += "<h3>" + esc(t("caveat_title")) + '</h3><ul class="reading">' +
      "<li>" + esc(t("caveat_x")) + "</li><li>" + esc(t("caveat_comments")) + "</li><li>" + esc(t("caveat_ads")) + "</li><li>" + esc(t("caveat_labels")) + "</li></ul>";
    const caveats = (((state.data.recommendations || {}).sentiment || {}).caveats) || [];
    if (caveats.length) {
      html += '<ul class="reading">' + caveats.map(function (line, index) {
        const shown = state.lang === "th" && caveatTh[index] ? caveatTh[index] : line;
        return "<li>" + esc(shown) + "</li>";
      }).join("") + "</ul>";
    }
    root.innerHTML = html;
  }
  function followerSnap(brand, channel) {
    var rows = channel === "x"
      ? (state.data.accounts || []).filter(function (row) { return row.brand === brand && row.channel === "x"; })
      : (state.data.social_accounts || []).filter(function (row) { return row.brand === brand && row.channel === channel; });
    if (!rows.length) return null;
    var sum = 0;
    var any = false;
    rows.forEach(function (row) {
      var n = numMetric(row.metrics && row.metrics.followers);
      if (n != null) { sum += n; any = true; }
    });
    return any ? sum : null;
  }
  function platformPosts(brand, channel) {
    if (channel === "instagram") return [];
    var bounds = contentBounds();
    return state.data.items.filter(function (item) {
      if (item.kind !== "post" || item.brand !== brand || item.channel !== channel) return false;
      if (channel === "x" && !item.official) return false;
      return dateIn(item.date, bounds.start, bounds.end) && passContentFilters(item);
    });
  }
  function sumPresent(posts, keys) {
    var sum = 0;
    var any = false;
    posts.forEach(function (item) {
      keys.forEach(function (key) {
        var n = numMetric(item.metrics && item.metrics[key]);
        if (n != null) { sum += n; any = true; }
      });
    });
    return any ? sum : null;
  }
  function avgOf(posts) {
    if (!posts.length) return null;
    var sum = sumPresent(posts, ["likes", "reactions", "comments", "shares"]);
    if (sum == null) return null;
    return Math.round((sum / posts.length) * 10) / 10;
  }
  function bxpRows() {
    var order = ["malee", "cocomax", "if", "unif", "tipco"];
    return order.map(function (id) {
      var brand = (state.data.brands || []).filter(function (row) { return row.id === id; })[0];
      if (!brand) return null;
      var cells = {};
      ["facebook", "tiktok", "x"].forEach(function (channel) {
        var posts = platformPosts(id, channel);
        cells[channel] = {
          posts: posts,
          fol: followerSnap(id, channel),
          postN: posts.length,
          likes: posts.length ? sumPresent(posts, ["likes", "reactions"]) : 0,
          views: channel === "facebook" || channel === "x" ? null : (posts.length ? sumPresent(posts, ["views"]) : 0),
          avg: avgOf(posts)
        };
      });
      cells.instagram = { fol: followerSnap(id, "instagram"), posts: [] };
      var all = cells.facebook.posts.concat(cells.tiktok.posts, cells.x.posts);
      cells.total = {
        posts: all,
        fol: [cells.facebook.fol, cells.tiktok.fol, cells.x.fol, cells.instagram.fol].reduce(function (sum, n) { return n == null ? sum : (sum || 0) + n; }, null),
        postN: all.length,
        likes: all.length ? sumPresent(all, ["likes", "reactions"]) : 0,
        views: (cells.facebook.views == null || cells.tiktok.views == null || cells.x.views == null) ? null : cells.facebook.views + cells.tiktok.views + cells.x.views,
        avg: avgOf(all)
      };
      return { brand: brand, cells: cells };
    }).filter(Boolean);
  }
  function bxpText(value) {
    return value == null ? "–" : String(value);
  }
  function renderBxp() {
    var roots = [document.getElementById("bxp"), document.getElementById("bxp-overview")].filter(Boolean);
    if (!roots.length) return;
    var rows = bxpRows();
    var key = state.bxpSort || "";
    if (key) {
      var parts = key.split(":");
      var dir = parts[2] === "asc" ? 1 : -1;
      rows.sort(function (a, b) {
        var left = a.cells[parts[0]][parts[1]];
        var right = b.cells[parts[0]][parts[1]];
        left = left == null ? -1 : left;
        right = right == null ? -1 : right;
        return (left - right) * dir;
      });
    }
    var allGroups = [["facebook", "Facebook"], ["tiktok", "TikTok"], ["x", "X"], ["instagram", "Instagram"], ["total", t("total_h")]];
    var phone = window.matchMedia("(max-width: 800px)").matches;
    var groups = phone ? allGroups.filter(function (group) { return group[0] === (state.bxpGroup || "facebook"); }) : allGroups;
    var html = "<h2>" + esc(t("bxp_title")) + "</h2>";
    html += '<p><button type="button" class="bxp-csv">' + esc(t("download")) + "</button></p>";
    html += '<div class="bxp-switch" role="group" aria-label="' + esc(t("filter_platform")) + '">';
    allGroups.forEach(function (group) {
      var on = (state.bxpGroup || "facebook") === group[0];
      html += '<button type="button" data-bxp-group="' + esc(group[0]) + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(group[1]) + "</button>";
    });
    html += "</div>";
    html += '<p class="hint bxp-scroll-hint">' + esc(t("bxp_scroll_hint")) + "</p>";
    html += '<div class="table-wrap"><table class="bxp" data-group="' + esc(phone ? (state.bxpGroup || "facebook") : "all") + '"><thead><tr><th class="sticky">' + esc(t("brand")) + "</th>";
    groups.forEach(function (group) {
      var span = group[0] === "instagram" ? 1 : 5;
      var icon = group[0] === "total" ? "" : platformIcon(group[0], group[1]);
      html += '<th class="plat grp-start" colspan="' + span + '">' + icon + esc(group[1]) + "</th>";
    });
    html += "</tr><tr><th class=\"sticky\"></th>";
    groups.forEach(function (group) {
      var fields = group[0] === "instagram" ? [["fol", t("fol")]] : [["fol", t("fol")], ["postN", t("posts_word")], ["likes", t("likes_h")], ["views", t("views_h")], ["avg", t("avg_h")]];
      fields.forEach(function (field, index) {
        var token = group[0] + ":" + field[0];
        var active = state.bxpSort.indexOf(token + ":") === 0;
        var dir = active && state.bxpSort.slice(-3) === "asc" ? "ascending" : active ? "descending" : "none";
        var arrow = dir === "ascending" ? "▲" : dir === "descending" ? "▼" : "↕";
        html += '<th class="' + (index === 0 ? "grp-start" : "") + '" aria-sort="' + dir + '"><button type="button" data-bxp-sort="' + esc(token) + '">' + esc(field[1]) + ' <span aria-hidden="true">' + arrow + "</span></button></th>";
      });
    });
    html += "</tr></thead><tbody>";
    rows.forEach(function (row) {
      html += '<tr class="' + (row.brand.us ? "bxp-us" : "") + '"><th class="sticky">' + esc(row.brand.name) + (row.brand.us ? ' <span class="ours-tag">' + esc(t("ours")) + "</span>" : "") + "</th>";
      groups.forEach(function (group) {
        var cell = row.cells[group[0]];
        var fields = group[0] === "instagram" ? ["fol"] : ["fol", "postN", "likes", "views", "avg"];
        fields.forEach(function (field, index) {
          var value = field === "postN" ? cell.postN : cell[field];
          var text = bxpText(field === "fol" ? cell.fol : value);
          html += '<td class="' + (index === 0 ? "grp-start" : "") + '"><button type="button" class="bxp-num" data-bxp="' + esc(row.brand.id + "|" + group[0] + "|" + field) + '">' + esc(text) + "</button></td>";
        });
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    html += '<p class="hint">' + esc(t("window_caption").replace("{w}", rangePhrase(contentBounds().start, contentBounds().end))) + "</p>";
    html += '<p class="hint">' + esc(t("avg_note")) + " " + esc(t("followers_note")) + "</p>";
    html += accountStatusHtml();
    roots.forEach(function (root) { root.innerHTML = html; });
  }
  function accountStatusHtml() {
    var rows = (state.data.coverage || []).filter(function (row) {
      if (row.brand && !state.brands.has(row.brand)) return false;
      if (state.channel !== "all" && row.channel !== state.channel) return false;
      return true;
    });
    if (!rows.length) return "";
    var html = '<details class="account-status"><summary class="toggle" aria-expanded="false">' + esc(t("snap_title")) + "</summary><table class=\"resp\"><thead><tr><th>" + esc(t("brand")) + "</th><th>" + esc(t("channel")) + "</th><th>" + esc(t("status")) + "</th></tr></thead><tbody>";
    rows.forEach(function (row) {
      html += "<tr><td>" + esc(brandName(row.brand)) + "</td><td>" + esc(channelName(row.channel)) + "</td><td>" + esc(statusLabel(row.status)) + "</td></tr>";
    });
    return html + "</tbody></table><p class=\"hint\">" + esc(t("followers_note")) + "</p></details>";
  }
  function renderActionBrief() {
    var root = document.getElementById("action-brief");
    if (!root) return;
    var file = state.data.recommendations;
    var recs = ((file && file.recommendations) || []).slice().sort(function (a, b) {
      var rank = { high: 0, medium: 1, low: 2 };
      return (rank[a.severity] == null ? 9 : rank[a.severity]) - (rank[b.severity] == null ? 9 : rank[b.severity]);
    });
    var html = "<h2>" + esc(t("actions_title")) + "</h2>";
    if (!recs.length) { root.innerHTML = html + "<p>" + nodata() + "</p>"; return; }
    html += '<ol class="action-lines">';
    recs.forEach(function (rec, index) {
      var custom = ACTION_TITLES[rec.id];
      var title = custom ? (state.lang === "th" ? custom.th : custom.en) : (state.lang === "th" && rec.title_th ? rec.title_th : (rec.title_en || ""));
      var now = ((rec.actions || {}).now || [])[0];
      var why = now ? lineFor(now) : "";
      html += "<li><span>" + String(index + 1) + ".</span><span><strong>" + esc(title) + "</strong> " + esc(why) + ' <a href="#notes" data-goto="notes" data-goto-id="action-' + esc(rec.id) + '">' + esc(t("see_detail")) + "</a></span></li>";
    });
    html += "</ol>";
    root.innerHTML = html;
  }
  function renderSiteBar() {
    var root = document.getElementById("site-bar");
    if (!root) return;
    var bounds = contentBounds();
    var datesOn = state.tab === "posts";
    var brandOn = selectedBrandChip();
    var html = '<div class="bar-pin"><div class="wrap">';
    html += '<p class="filter-summary" id="filter-summary">' + esc(summarySide(brandName("malee"), ownedScoped(bounds, "malee"))) + " | " + esc(summarySide(t("all"), ownedScoped(bounds, ""))) + "</p>";
    html += '<button type="button" class="edit-filters" id="edit-filters" aria-expanded="' + (state.filtersOpen ? "true" : "false") + '">' + esc(t("edit_filters")) + "</button>";
    html += '<button type="button" id="reset">' + esc(t("reset")) + "</button>";
    if (state.backNav) html += '<button type="button" id="back-chip">' + esc(t("back")) + "</button>";
    html += "</div></div>";
    html += '<div class="site-chips"><div class="wrap">';
    html += '<div class="fg" role="group" aria-label="' + esc(t("filter_brand")) + '"><span class="fg-k">' + esc(t("filter_brand")) + "</span>";
    html += '<button type="button" class="chip' + (brandOn === "all" ? " on" : "") + '" data-content-brand="all" aria-pressed="' + (brandOn === "all" ? "true" : "false") + '">' + esc(t("all")) + "</button>";
    (state.data.brands || []).forEach(function (brand) {
      var on = brandOn === brand.id;
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-content-brand="' + esc(brand.id) + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(brand.name) + "</button>";
    });
    html += "</div>";
    html += '<div class="fg" role="group" aria-label="' + esc(t("filter_platform")) + '"><span class="fg-k">' + esc(t("filter_platform")) + "</span>";
    [["all", t("all")], ["facebook", channelName("facebook")], ["tiktok", channelName("tiktok")]].forEach(function (pair) {
      var on = state.channel === pair[0];
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-content-platform="' + pair[0] + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(pair[1]) + "</button>";
    });
    html += '<button type="button" class="chip" data-content-platform="instagram" disabled aria-disabled="true">' + esc(channelName("instagram")) + " · " + esc(t("not_collected")) + "</button>";
    html += '<button type="button" class="chip' + (state.channel === "x" ? " on" : "") + '" data-content-platform="x" aria-pressed="' + (state.channel === "x" ? "true" : "false") + '">' + esc(channelName("x")) + "</button></div>";
    html += '<div class="fg dates' + (datesOn ? "" : " is-grey") + '" role="group" aria-label="' + esc(t("filter_date")) + '"><span class="fg-k">' + esc(t("filter_date")) + "</span>";
    [["7", "filter_7"], ["30", "filter_30"], ["all", "filter_all"]].forEach(function (pair) {
      var on = state.contentRange === pair[0];
      html += '<button type="button" class="chip' + (on ? " on" : "") + '" data-content-range="' + pair[0] + '" aria-pressed="' + (on ? "true" : "false") + '"' + (datesOn ? "" : " disabled") + ">" + esc(t(pair[1])) + "</button>";
    });
    html += '<span class="hint" id="content-dates">' + esc(rangePhrase(bounds.start, bounds.end)) + "</span></div>";
    html += "</div></div>";
    var note = document.getElementById("date-note");
    if (note) {
      note.hidden = datesOn;
      note.textContent = t("date_posts_only");
    }
    root.className = "site-bar" + (state.filtersOpen ? " open" : "");
    root.innerHTML = html;
    pinOffset();
  }
  function closePhoneFilters() {
    if (window.matchMedia && window.matchMedia("(max-width: 800px)").matches) state.filtersOpen = false;
  }
  function clearTransient() {
    state.drillPosts = null;
    state.drillOverview = null;
    state.analysisId = "";
    state.backNav = null;
  }
  function resetView() {
    applyDefaults();
    state.contentRange = "30";
    state.themeQuery = "";
    state.themeOn = [];
    state.presenterTag = false;
    state.openCaps = {};
    state.feedSort = "new";
    state.bxpGroup = "facebook";
    state.filtersOpen = false;
    clearTransient();
    renderSections();
  }
  function renderSections() {
    clearCharts();
    clearTrendCharts();
    clearOverviewCharts();
    paintStatic();
    renderWhat();
    renderFilterBadge();
    renderLegend();
    const collected = document.getElementById("collected-date");
    collected.textContent = fmtDate(state.data.meta.collected_date);
    collected.setAttribute("datetime", String(state.data.meta.collected_date || "").slice(0, 10));
    const zone = state.data.meta.timezone || "";
    document.getElementById("tz").textContent = zone;
    const footDate = document.getElementById("collected-foot");
    if (footDate) {
      footDate.textContent = fmtDate(state.data.meta.collected_date);
      footDate.setAttribute("datetime", String(state.data.meta.collected_date || "").slice(0, 10));
    }
    const footZone = document.getElementById("tz-foot");
    if (footZone) footZone.textContent = zone;
    document.querySelectorAll("#score-switch [data-score-mode]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-score-mode") === activeMode() ? "true" : "false");
    });
    const range = document.getElementById("range");
    if (range) range.innerHTML = esc(t("showing")) + " " + when(state.from) + " – " + when(state.to);

    const visible = state.data.items.filter(itemVisible);
    const postOnly = visible.filter(function (item) { return item.kind === "post"; });
    const comments = visible.filter(function (item) { return item.kind === "comment"; });
    const ads = visible.filter(function (item) { return item.kind === "ad"; });
    const labeled = visible.filter(function (item) { return item.label; });

    renderBoard();
    renderAttention();
    renderAllAlerts();
    renderVerdicts();
    renderBxp();
    renderActions(document.getElementById("summary"));
    renderActionBrief();
    renderQa();
    renderThemeRules();
    renderExplorer();
    renderTopPosts();
    const notesRoot = document.getElementById("campaign-notes");
    if (notesRoot) renderSummary(notesRoot);
    renderTrends();
    renderDetail();
    renderFrequency(postOnly, comments, ads);
    renderActivities(document.getElementById("timeline"));
    renderPrices(document.getElementById("prices"));
    renderSentiment(labeled);
    renderFeed();
    renderComparison(postOnly, comments, ads);
    renderSnapshots();
    renderCoverage(document.getElementById("coverage"));
    state.lastPosts = postOnly;
    applyTab();
    document.body.dataset.ready = "1";
    document.body.dataset.pilotFlag = state.data.meta.pilot_mode ? "on" : "off";
  }

  const pop = document.getElementById("pop");
  let pinned = false;
  let hideTimer = 0;

  function showMover(el) {
    var rows;
    try { rows = JSON.parse(decodeURIComponent(el.getAttribute("data-mover"))); }
    catch (error) { return; }
    if (!rows || !rows.length) return;
    var title = el.getAttribute("data-mover-title") || t("show_list");
    var html = '<div class="pop-h"><strong>' + esc(title) + " · " + String(rows.length) + " " + esc(itemsWord(rows.length)) + '</strong><button type="button" class="ghost" id="pop-back">' + esc(t("back")) + '</button><button type="button" class="ghost" id="pop-close">' + esc(t("close")) + "</button></div>";
    rows.forEach(function (row) {
      var thai = /[\u0E00-\u0E7F]/.test(row.quote || "");
      html += '<article class="item-card">';
      html += "<p>" + when(row.date) + " " + platformIcon(row.channel, channelName(row.channel)) + " " + esc(brandName(row.brand));
      if (row.sentiment) html += ' <span class="hs">' + esc(sentimentName(row.sentiment)) + "</span>";
      html += "</p>";
      if (row.quote) html += '<p' + (thai ? ' lang="th"' : "") + ">" + esc(row.quote) + "</p>";
      if (row.url) html += '<p><a href="' + esc(row.url) + '" target="_blank" rel="noopener">' + esc(t("open_post")) + "</a></p>";
      if (row.sources && row.sources.length) {
        html += '<details><summary class="toggle" aria-expanded="false">' + esc(t("details_toggle")) + "</summary>";
        row.sources.forEach(function (source) {
          html += "<p>" + esc(source.collected_at || "") + " · " + esc(t("method")) + ": " + esc(source.method || "") + "</p>";
        });
        html += "</details>";
      }
      html += "</article>";
    });
    var back = document.getElementById("drawer-back");
    pop.className = "src-pop";
    pop.innerHTML = html;
    pop.hidden = false;
    if (back) back.hidden = false;
    pinned = true;
    var close = document.getElementById("pop-close");
    if (close) close.focus();
  }
  function showPop(el) {
    let sources;
    try { sources = JSON.parse(decodeURIComponent(el.dataset.evidence)); }
    catch (error) { return; }
    if (!sources || !sources.length) return;
    var back = document.getElementById("drawer-back");
    pop.className = "src-pop";
    pop.innerHTML = '<div class="pop-h"><strong>' + esc(t("sources_n").replace("{n}", String(sources.length))) + '</strong><button type="button" class="ghost" id="pop-close">' + esc(t("close")) + "</button></div>" +
      sources.map(function (source) {
        const words = String(source.label || "").trim();
        const title = words ? '<p class="pop-title">' + esc(words.slice(0, 140)) + "</p>" : "";
        return "<article>" + title +
          "<p><a href=\"" + esc(source.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(source.url) + "</a></p>" +
          "<p><span class=\"k\">" + esc(t("collected")) + '</span> <span class="when">' + esc(source.collected_at) + "</span></p>" +
          '<p class="muted"><span class="k">' + esc(t("technical")) + "</span> " + esc(t("method")) + ": " + esc(source.method) + "</p>" +
          "</article>";
      }).join("");
    pop.hidden = false;
    if (back) back.hidden = false;
    pinned = true;
    var close = document.getElementById("pop-close");
    if (close) close.focus();
  }

  function closePop() {
    pinned = false;
    pop.hidden = true;
    pop.innerHTML = "";
    var back = document.getElementById("drawer-back");
    if (back) back.hidden = true;
  }
  function csvCell(value) {
    const text = String(value == null ? "" : value).replace(/"/g, '""');
    return '"' + text + '"';
  }
  function exportBxp() {
    var rows = bxpRows();
    var en = state.lang === "en";
    var head = [en ? "Brand" : "แบรนด์"];
    ["Facebook", "TikTok", "X"].forEach(function (name) {
      [en ? "Fol." : "ผู้ติดตาม", en ? "Posts" : "โพสต์", en ? "Likes/reactions" : "ถูกใจ/ปฏิกิริยา", en ? "Views" : "ยอดดู", en ? "Avg." : "เฉลี่ย"].forEach(function (field) {
        head.push(name + " " + field);
      });
    });
    head.push((en ? "Instagram" : "อินสตาแกรม") + " " + (en ? "Fol." : "ผู้ติดตาม"));
    ["Fol.", "Posts", "Likes/reactions", "Views", "Avg."].forEach(function (field, index) {
      var th = ["ผู้ติดตาม", "โพสต์", "ถูกใจ/ปฏิกิริยา", "ยอดดู", "เฉลี่ย"][index];
      head.push((en ? "Total" : "รวม") + " " + (en ? field : th));
    });
    var lines = [head.join(",")];
    rows.forEach(function (row) {
      var values = [row.brand.name];
      ["facebook", "tiktok", "x"].forEach(function (channel) {
        var cell = row.cells[channel];
        values.push(cell.fol, cell.postN, cell.likes, cell.views, cell.avg);
      });
      values.push(row.cells.instagram.fol);
      var total = row.cells.total;
      values.push(total.fol, total.postN, total.likes, total.views, total.avg);
      lines.push(values.map(function (value) { return csvCell(value == null ? "" : value); }).join(","));
    });
    var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "brand-platform.csv";
    link.click();
  }
  function exportMentions() {
    const rows = state.mentionRows || [];
    const header = ["date", "brand", "platform", "type", "sentiment", "topics", "window", "quote_th", "translation_en", "url", "checky_status", "checky_batch"];
    const lines = [header.join(",")].concat(rows.map(function (item) {
      return [
        item.date || "",
        item.brand || "",
        item.channel || "",
        item.type || "",
        (item.label && item.label.sentiment) || "",
        ((item.label && item.label.topics) || []).join("|"),
        (item.label && item.label.window) || item.window || "",
        (item.label && item.label.evidence_quote) || item.title || "",
        (item.label && item.label.translation_en) || "",
        item.url || "",
        (item.label && item.label.checky_status) || "",
        (item.label && item.label.checky_batch) || ""
      ].map(csvCell).join(",");
    }));
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "malee-mentions.csv";
    link.click();
  }
  function keepScroll(draw) {
    var y = window.scrollY;
    var active = document.activeElement && document.activeElement.id;
    draw();
    window.scrollTo(0, y);
    if (active) {
      var el = document.getElementById(active);
      if (el && el.focus) el.focus();
    }
  }
  window.applyInsights = function (data) {
    window.__TEST_INSIGHTS__ = data || {};
    state.insights = Object.assign({}, state.insights || {}, data || {});
    renderExplorer();
  };
  document.body.addEventListener("click", function (event) {
    const goto = event.target.closest ? event.target.closest("[data-goto]") : null;
    if (goto) {
      event.preventDefault();
      state.backNav = { tab: state.tab, y: window.scrollY };
      state.tab = goto.getAttribute("data-goto") || "overview";
      if (history.replaceState) history.replaceState(null, "", "#" + state.tab);
      applyTab();
      const target = document.getElementById(goto.getAttribute("data-goto-id") || "");
      land(target);
      return;
    }
    if (event.target.id === "pop-close" || event.target.id === "pop-back") { closePop(); return; }
    if (event.target.id === "score-read-summary" || (event.target.closest && event.target.closest("#score-read-summary"))) {
      var readBtn = document.getElementById("score-read-summary");
      var readPanel = document.getElementById("score-read-panel");
      var expanded = readBtn.getAttribute("aria-expanded") === "true";
      readBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (readPanel) readPanel.hidden = expanded;
      return;
    }
    const moverBtn = event.target.closest ? event.target.closest("[data-mover]") : null;
    if (moverBtn) { showMover(moverBtn); return; }
    if (event.target.id === "reset") { resetView(); return; }
    if (event.target.id === "edit-filters") {
      state.filtersOpen = !state.filtersOpen;
      renderSiteBar();
      return;
    }
    if (event.target.id === "back-chip" && state.backNav) {
      var back = state.backNav;
      state.backNav = null;
      state.tab = back.tab;
      if (history.replaceState) history.replaceState(null, "", "#" + state.tab);
      applyTab();
      window.scrollTo({ top: back.y || 0, behavior: "auto" });
      return;
    }
    const drillBack = event.target.closest ? event.target.closest("[data-drill-back]") : null;
    if (drillBack) { backToOrigin(drillBack.getAttribute("data-drill-back")); return; }
    const drillClose = event.target.closest ? event.target.closest("[data-drill-close]") : null;
    if (drillClose) { closeList(drillClose.getAttribute("data-drill-close")); return; }
    const showTheme = event.target.closest ? event.target.closest("[data-show-theme]") : null;
    if (showTheme) {
      var showId = showTheme.getAttribute("data-show-theme");
      var showPosts = ownedIn(contentBounds()).filter(function (item) { return themeIdsOf(item).indexOf(showId) !== -1; });
      openList("posts", themeName(showId) + " — " + showPosts.length + " " + postsWord(showPosts.length) + " · " + rangePhrase(contentBounds().start, contentBounds().end), showPosts, "", showTheme);
      return;
    }
    const rangeBtn = event.target.closest ? event.target.closest("[data-content-range]") : null;
    if (rangeBtn && !rangeBtn.disabled) {
      state.contentRange = rangeBtn.getAttribute("data-content-range") || "30";
      closePhoneFilters();
      clearTransient();
      keepScroll(function () { renderExplorer(); renderBxp(); renderSiteBar(); });
      return;
    }
    const brandChip = event.target.closest ? event.target.closest("[data-content-brand]") : null;
    if (brandChip) {
      var brandId = brandChip.getAttribute("data-content-brand");
      var ids = (state.data.brands || []).map(function (brand) { return brand.id; });
      state.brands = new Set(brandId === "all" ? ids : [brandId]);
      closePhoneFilters();
      clearTransient();
      keepScroll(function () { renderSections(); });
      return;
    }
    const platChip = event.target.closest ? event.target.closest("[data-content-platform]") : null;
    if (platChip && !platChip.disabled) {
      state.channel = platChip.getAttribute("data-content-platform") || "all";
      closePhoneFilters();
      clearTransient();
      keepScroll(function () { renderSections(); });
      return;
    }
    const analysisBtn = event.target.closest ? event.target.closest("[data-analysis]") : null;
    if (analysisBtn) {
      var analysisId = analysisBtn.getAttribute("data-analysis");
      state.analysisId = state.analysisId === analysisId ? "" : analysisId;
      state.scrollAnalysis = !!state.analysisId;
      renderExplorer();
      return;
    }
    const focusTheme = event.target.closest ? event.target.closest("[data-focus-theme]") : null;
    if (focusTheme) {
      var focusParts = focusTheme.getAttribute("data-focus-theme").split("|");
      var focusPosts = postsForCell(focusParts[0], focusParts[1]);
      openContentDrawer(themeName(focusParts[1]) + " · " + brandName(focusParts[0]), focusPosts);
      return;
    }
    const gapCell = event.target.closest ? event.target.closest("[data-gap]") : null;
    if (gapCell && String(gapCell.getAttribute("data-gap") || "").indexOf("|") !== -1) {
      var gapParts = gapCell.getAttribute("data-gap").split("|");
      var gapPosts = gapParts[0].indexOf("fmt-") === 0
        ? ownedIn(contentBounds()).filter(function (item) {
          if (item.brand !== gapParts[1]) return false;
          var fmt = gapParts[0].slice(4);
          return fmt === "missing" ? !item.format : item.format === fmt;
        })
        : postsForCell(gapParts[1], gapParts[0]);
      openList("posts", (gapParts[0].indexOf("fmt-") === 0 ? (gapParts[0].slice(4) === "missing" ? t("format_missing") : formatLabel(gapParts[0].slice(4))) : themeName(gapParts[0])) + " · " + brandName(gapParts[1]) + " — " + gapPosts.length + " " + postsWord(gapPosts.length) + " · " + rangePhrase(contentBounds().start, contentBounds().end), gapPosts, "", gapCell);
      return;
    }
    const gapMark = event.target.closest ? event.target.closest("[data-gap-marker]") : null;
    if (gapMark) {
      var themeId = gapMark.getAttribute("data-gap-marker");
      var owned = ownedIn(contentBounds());
      var rivals = state.data.brands.filter(function (brand) { return !brand.us; });
      var hit = rivals.filter(function (brand) {
        return owned.filter(function (item) { return item.brand === brand.id && themeIdsOf(item).indexOf(themeId) !== -1; }).length >= GAP.themePosts;
      });
      var marked = owned.filter(function (item) {
        return hit.some(function (brand) { return brand.id === item.brand; }) && themeIdsOf(item).indexOf(themeId) !== -1;
      });
      openList("posts", themeName(themeId) + " — " + marked.length + " " + postsWord(marked.length) + " · " + rangePhrase(contentBounds().start, contentBounds().end), marked, "", gapMark);
      return;
    }
    const openPost = event.target.closest ? event.target.closest("[data-open-post]") : null;
    if (openPost) {
      var postId = openPost.getAttribute("data-open-post");
      state.openPost = state.openPost === postId ? "" : postId;
      renderExplorer();
      renderBxp();
      return;
    }
    const verdictBtn = event.target.closest ? event.target.closest("[data-verdict]") : null;
    if (verdictBtn) {
      var which = verdictBtn.getAttribute("data-verdict");
      var bounds = contentBounds();
      var inRange = function (item) { return dateIn(item.date, bounds.start, bounds.end); };
      var listed = [];
      var note = "";
      if (which === "1") listed = state.data.items.filter(function (item) { return item.kind === "post" && item.channel === "facebook" && (item.brand === "malee" || item.brand === "tipco") && inRange(item); });
      else if (which === "2") listed = state.data.items.filter(function (item) { return item.kind === "post" && item.channel === "facebook" && item.brand === "malee" && (item.window === "current" || item.window === "previous"); });
      else if (which === "3") listed = state.data.items.filter(function (item) { return item.kind === "post" && item.channel === "tiktok" && (item.brand === "malee" || item.brand === "tipco") && inRange(item); });
      else {
        note = t("not_post_based");
        listed = state.data.items.filter(function (item) { return item.label && item.brand === "malee" && (item.label.window || item.window) === "current"; });
      }
      openList("overview", t("show_list") + " — " + listed.length + " " + postsWord(listed.length), listed, note, verdictBtn);
      return;
    }
    const bxpNum = event.target.closest ? event.target.closest("[data-bxp]") : null;
    if (bxpNum) {
      var bits = bxpNum.getAttribute("data-bxp").split("|");
      var row = bxpRows().filter(function (entry) { return entry.brand.id === bits[0]; })[0];
      var cell = row && row.cells[bits[1]];
      var posts = bits[2] === "fol" || !cell ? [] : cell.posts;
      var note = bits[2] === "fol" ? t("not_post_based") + " " + t("followers_note") : "";
      openList("posts", brandName(bits[0]) + " · " + bits[1] + " — " + posts.length + " " + postsWord(posts.length) + " · " + rangePhrase(contentBounds().start, contentBounds().end), posts, note, bxpNum);
      return;
    }
    const bxpGroup = event.target.closest ? event.target.closest("[data-bxp-group]") : null;
    if (bxpGroup) {
      state.bxpGroup = bxpGroup.getAttribute("data-bxp-group") || "facebook";
      renderBxp();
      return;
    }
    const bxpSort = event.target.closest ? event.target.closest("[data-bxp-sort]") : null;
    if (bxpSort) {
      var sortKey = bxpSort.getAttribute("data-bxp-sort");
      state.bxpSort = state.bxpSort === sortKey + ":desc" ? sortKey + ":asc" : sortKey + ":desc";
      renderBxp();
      return;
    }
    if (event.target.closest && event.target.closest(".bxp-csv")) { exportBxp(); return; }
    const praiseBtn = event.target.closest ? event.target.closest("[data-praise]") : null;
    if (praiseBtn) {
      var praiseParts = praiseBtn.getAttribute("data-praise").split("|");
      var praisePosts = state.data.items.filter(function (item) {
        if (!item.label || (item.label.window || item.window) !== "current" || item.brand !== praiseParts[0]) return false;
        if (praiseParts[1] === "pos") return item.label.sentiment === "positive" && !item.label.presenter_only;
        return item.label.sentiment === "negative";
      });
      openContentDrawer(brandName(praiseParts[0]) + " · " + t(praiseParts[1] === "pos" ? "praise_pos" : "praise_neg"), praisePosts);
      return;
    }
    const modeBtn = event.target.closest ? event.target.closest("[data-score-mode]") : null;
    if (modeBtn) { state.scoreMode = modeBtn.getAttribute("data-score-mode"); renderSections(); return; }
    const trendBtn = event.target.closest ? event.target.closest("[data-trend-channel]") : null;
    if (trendBtn) { state.trendChannel = trendBtn.getAttribute("data-trend-channel") || "all"; state.tab = "scores"; renderSections(); return; }
    const spanBtn = event.target.closest ? event.target.closest("[data-trend-span]") : null;
    if (spanBtn) { state.trendSpan = spanBtn.getAttribute("data-trend-span") === "recent" ? "recent" : "all"; state.tab = "scores"; renderSections(); return; }
    const numbersBtn = event.target.closest ? event.target.closest("[data-trend-numbers]") : null;
    if (numbersBtn) { state.trendNumbers = !state.trendNumbers; state.tab = "scores"; renderSections(); return; }
    const monthSpanBtn = event.target.closest ? event.target.closest("[data-month-span]") : null;
    if (monthSpanBtn) { state.monthSpan = monthSpanBtn.getAttribute("data-month-span") === "all" ? "all" : "six"; state.tab = "scores"; renderSections(); return; }
    const monthChannelBtn = event.target.closest ? event.target.closest("[data-month-channel]") : null;
    if (monthChannelBtn) { state.monthChannel = monthChannelBtn.getAttribute("data-month-channel") || "all"; state.tab = "scores"; renderSections(); return; }
    const alertMore = event.target.closest ? event.target.closest("[data-alert-more]") : null;
    if (alertMore) { state.alertAll = !state.alertAll; state.tab = "scores"; renderSections(); return; }
    const feedBrand = event.target.closest ? event.target.closest("[data-feed-brand]") : null;
    if (feedBrand) { state.feedBrand = feedBrand.getAttribute("data-feed-brand"); renderSections(); return; }
    const feedPlat = event.target.closest ? event.target.closest("[data-feed-plat]") : null;
    if (feedPlat) { state.feedPlat = feedPlat.getAttribute("data-feed-plat"); renderSections(); return; }
    const feedWindow = event.target.closest ? event.target.closest("[data-feed-window]") : null;
    if (feedWindow) { state.feedWindow = feedWindow.getAttribute("data-feed-window"); renderSections(); return; }
    const more = event.target.closest ? event.target.closest("[data-more]") : null;
    if (more) {
      const id = more.getAttribute("data-more");
      state.openCaps[id] = !state.openCaps[id];
      keepScroll(function () { renderExplorer(); });
      return;
    }
    const keyword = event.target.closest ? event.target.closest("[data-keyword]") : null;
    if (keyword) { state.keyword = keyword.getAttribute("data-keyword") || ""; state.tab = "sentiment"; renderSections(); return; }
    if (event.target.id === "mention-csv") { exportMentions(); return; }
    if (event.target.id === "mention-print") { document.body.dataset.print = "mentions"; window.print(); document.body.dataset.print = ""; return; }
    const sentBrand = event.target.closest ? event.target.closest("[data-sent-brand]") : null;
    if (sentBrand && !(event.target.closest("button") || event.target.closest("a"))) {
      state.sentFocus = state.sentFocus === sentBrand.getAttribute("data-sent-brand") ? "" : sentBrand.getAttribute("data-sent-brand");
      renderSections();
      return;
    }
    const button = event.target.closest ? event.target.closest("button.ev") : null;
    if (button) { showPop(button, true); return; }
    const feedback = event.target.closest ? event.target.closest(".feedback") : null;
    if (feedback && !feedback.dataset.open) {
      feedback.dataset.open = "1";
      const box = document.createElement("span");
      box.className = "pilot";
      box.setAttribute("data-pilot", "1");
      box.innerHTML = '<input class="pilot" data-pilot="1" type="text" id="fb-note" placeholder="' + esc(t("note_placeholder")) + '"> <button type="button" class="solid pilot" data-pilot="1" id="fb-send">' + esc(t("send")) + "</button>";
      feedback.after(box);
      box.querySelector("#fb-send").addEventListener("click", function () {
        const body = new URLSearchParams({
          item_url: feedback.dataset.itemUrl,
          brand: feedback.dataset.brand,
          channel: feedback.dataset.channel,
          note: box.querySelector("#fb-note").value,
          page: location.href,
          submitted_at: new Date().toISOString()
        });
        fetch(state.data.meta.feedback_url, { method: "POST", mode: "no-cors", body: body }).then(function () {
          feedback.textContent = t("sent");
        }).catch(function () {
          feedback.textContent = t("send_failed");
        });
      });
      return;
    }
    const themeChip = event.target.closest ? event.target.closest("[data-theme-id]") : null;
    if (themeChip) {
      var id = themeChip.getAttribute("data-theme-id");
      var list = (state.themeOn || []).slice();
      var at = list.indexOf(id);
      if (at === -1) list.push(id);
      else list.splice(at, 1);
      state.themeOn = list;
      renderExplorer();
      return;
    }
    const presenterChip = event.target.closest ? event.target.closest("[data-presenter-tag]") : null;
    if (presenterChip) {
      state.presenterTag = !state.presenterTag;
      renderExplorer();
      return;
    }
    const brandCard = event.target.closest ? event.target.closest("[data-brand-card]") : null;
    if (brandCard && !(event.target.closest(".ev") || event.target.closest("a") || event.target.closest("button"))) {
      state.focus = brandCard.dataset.brandCard;
      renderDetail();
      return;
    }
    if (event.target.id === "drawer-back") { closePop(); return; }
    if (event.target.closest && event.target.closest("#pop")) return;
    if (pinned && !(event.target.closest && event.target.closest("button.ev"))) closePop();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closePop();
  });

  document.body.addEventListener("toggle", function (event) {
    var summary = event.target.querySelector && event.target.querySelector("summary.toggle");
    if (summary) summary.setAttribute("aria-expanded", event.target.open ? "true" : "false");
  }, true);
  document.body.addEventListener("change", function (event) {
    if (event.target.id === "score-month") {
      state.scoreMonth = event.target.value;
      renderTrends();
      if (state.tab === "scores") { drawTrendCharts(); drawSentimentCharts(); }
    }
    if (event.target.id === "feed-public") { state.feedPublic = event.target.checked; renderSections(); }
    if (event.target.id === "feed-sort") {
      state.feedSort = event.target.value || "new";
      keepScroll(function () { renderExplorer(); });
    }
    if (event.target.id === "mention-sort") { state.mentionSort = event.target.value; renderSections(); }
  });
  document.body.addEventListener("input", function (event) {
    if (event.target.id === "theme-q") {
      state.themeQuery = event.target.value;
      renderExplorer();
      var themeBox = document.getElementById("theme-q");
      if (themeBox) {
        themeBox.focus();
        themeBox.selectionStart = themeBox.selectionEnd = themeBox.value.length;
      }
      return;
    }
    if (event.target.id !== "mention-q") return;
    state.mentionQuery = event.target.value;
    renderSections();
    const box = document.getElementById("mention-q");
    if (box) { box.focus(); box.selectionStart = box.selectionEnd = box.value.length; }
  });
  const filtersToggle = document.getElementById("filters-toggle");
  if (filtersToggle) {
    filtersToggle.addEventListener("click", function () {
      const panel = document.getElementById("filter-panel");
      const open = panel.hidden;
      panel.hidden = !open;
      filtersToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  var filtersRoot = document.getElementById("filters");
  if (filtersRoot) {
    filtersRoot.addEventListener("change", function () {
      readFilters();
      renderSections();
    });
    filtersRoot.addEventListener("click", function (event) {
      if (event.target.id === "reset") resetView();
    });
  }
  document.getElementById("prices").addEventListener("change", function (event) {
    if (event.target.id === "price-product") state.priceProduct = event.target.value;
    if (event.target.id === "price-category") state.priceCategory = event.target.value;
    if (event.target.id === "price-min") state.priceMin = event.target.value;
    if (event.target.id === "price-max") state.priceMax = event.target.value;
    if (event.target.id && event.target.id.indexOf("price-") === 0) renderSections();
  });
  document.getElementById("tabs").addEventListener("click", function (event) {
    const button = event.target.closest("[data-tab]");
    if (!button || button.dataset.tab === state.tab) return;
    state.tab = button.dataset.tab;
    if (history.replaceState) history.replaceState(null, "", "#" + state.tab);
    applyTab();
    land(null);
  });
  document.getElementById("tabs").addEventListener("keydown", function (event) {
    const order = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (order.indexOf(event.key) === -1) return;
    const buttons = [].slice.call(document.querySelectorAll("#tabs [data-tab]"));
    let index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    if (event.key === "Home") index = 0;
    else if (event.key === "End") index = buttons.length - 1;
    else if (event.key === "ArrowRight") index = (index + 1) % buttons.length;
    else index = (index - 1 + buttons.length) % buttons.length;
    event.preventDefault();
    buttons[index].focus();
    buttons[index].click();
  });
  if (window.matchMedia) {
    var bxpMedia = window.matchMedia("(max-width: 800px)");
    if (bxpMedia.addEventListener) bxpMedia.addEventListener("change", function () { renderBxp(); });
  }
  document.getElementById("lang-en").addEventListener("click", function () { setLang("en"); });
  document.getElementById("lang-th").addEventListener("click", function () { setLang("th"); });

  function setLang(lang) {
    state.lang = lang === "th" ? "th" : "en";
    try { localStorage.setItem("malee-lang", state.lang); } catch (error) { /* ignore */ }
    buildFilters();
    renderSections();
  }

  async function init() {
    const params = new URLSearchParams(location.search);
    const saved = params.get("lang") || localStorage.getItem("malee-lang") || "en";
    state.lang = saved === "th" ? "th" : "en";
    const response = await fetch("data/data.json");
    if (!response.ok) throw new Error("data/data.json");
    state.data = await response.json();
    (state.data.brands || []).forEach(function (brand) {
      if (BRAND_COLORS[brand.id]) brand.color = BRAND_COLORS[brand.id];
    });
    const hash = String(location.hash || "").replace("#", "");
    if (["overview", "scores", "posts", "notes"].indexOf(hash) !== -1) state.tab = hash;
    applyDefaults();
    buildFilters();
    renderSections();
    fetch("data/thumbs.csv").then(function (res) {
      if (!res.ok) return "";
      return res.text();
    }).then(function (text) {
      var map = {};
      String(text || "").split("\n").slice(1).forEach(function (line) {
        var bits = line.split(",");
        if (bits[0] && bits[1]) map[bits[0].trim()] = bits[1].trim();
      });
      state.thumbs = map;
      if (document.body.dataset.ready) renderExplorer();
    }).catch(function () {});
    fetch("data/insights.json").then(function (res) {
      if (!res.ok) return null;
      return res.json();
    }).then(function (data) {
      var merged = Object.assign({}, data || {}, window.__TEST_INSIGHTS__ || {});
      var before = JSON.stringify(state.insights || {});
      state.insights = merged;
      if (JSON.stringify(merged) !== before) renderExplorer();
    }).catch(function () { /* no insights file yet */ });
  }

  document.body.addEventListener("error", function (event) {
    const img = event.target;
    if (!img || !img.classList || !img.classList.contains("brand-logo")) return;
    const badge = document.createElement("span");
    badge.className = "logo-fallback";
    badge.textContent = img.getAttribute("data-fallback") || "";
    badge.style.background = img.getAttribute("data-color") || "#0A6B38";
    img.replaceWith(badge);
  }, true);

  function renderWeekNumbers(weeks, brands, series, meta) {
    const root = document.getElementById("trend-numbers");
    if (!root) return;
    root.hidden = !state.trendNumbers;
    if (!state.trendNumbers) {
      root.innerHTML = "";
      return;
    }
    const indexes = [];
    weeks.forEach(function (_week, index) {
      if (brands.some(function (brand) { return series[brand.id][index] > 0; })) indexes.push(index);
    });
    if (!indexes.length) {
      root.innerHTML = "<p>" + esc(t("no_data_yet")) + "</p>";
      return;
    }
    let html = '<div class="table-scroll"><table class="num-table"><thead><tr><th>' + esc(state.lang === "th" ? "สัปดาห์" : "Week") + "</th>";
    brands.forEach(function (brand) { html += "<th>" + esc(brand.name) + "</th>"; });
    html += "</tr></thead><tbody>";
    indexes.forEach(function (index) {
      html += "<tr><th>" + when(weeks[index]) + "</th>";
      brands.forEach(function (brand) {
        const value = series[brand.id][index];
        const point = meta[brand.id][index];
        if (value > 0 && point && point.sources && point.sources.length) {
          html += '<td><button type="button" class="ev metric" data-week-count data-week="' + weeks[index] + '" data-brand="' + esc(brand.id) + '" data-count="' + value + '" data-evidence="' + enc(point.sources) + '">' + value + "</button></td>";
        } else html += "<td></td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    root.innerHTML = html;
  }

  window.addEventListener("resize", function () { pinOffset(); });

  init().catch(function () {
    document.getElementById("summary").innerHTML = "<p>" + nodata() + "</p>";
    document.body.dataset.ready = "error";
  });
})();
