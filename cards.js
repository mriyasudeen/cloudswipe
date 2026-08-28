window.CLOUDSWIPE_CARDS = [
  {
    id: "gsi-consistency",
    deck: "Development",
    question: "What consistency can a DynamoDB GSI query use?",
    answer: "Eventually consistent reads only. A GSI query cannot request strong consistency.",
    memory: "GSI = Global, Separate, Eventually consistent."
  },
  {
    id: "gsi-capacity",
    deck: "Development",
    question: "Which capacity does a GSI query consume?",
    answer: "The GSI’s own read capacity—not the base table’s RCUs.",
    memory: "Query the index, charge the index."
  },
  {
    id: "gsi-write-throttle",
    deck: "Development",
    question: "Can a low-capacity GSI throttle writes to the base table?",
    answer: "Yes. If a table write updates the GSI, insufficient GSI WCUs can throttle the whole write.",
    memory: "A weak index can block a strong table."
  },
  {
    id: "stream-old",
    deck: "Development",
    question: "Which DynamoDB StreamViewType captures the item before a change?",
    answer: "OLD_IMAGE captures the complete item as it appeared before modification or deletion.",
    memory: "OLD = the before photo."
  },
  {
    id: "stream-both",
    deck: "Development",
    question: "Which StreamViewType captures before and after?",
    answer: "NEW_AND_OLD_IMAGES captures both complete versions of the item.",
    memory: "Calculate a change? You need both photos."
  },
  {
    id: "cloudfront-function",
    deck: "Development",
    question: "Cheapest edge option for a lightweight country redirect?",
    answer: "A viewer-request CloudFront Function using CloudFront-Viewer-Country.",
    memory: "Tiny edge logic = CloudFront Function."
  },
  {
    id: "origin-failover",
    deck: "Development",
    question: "How does CloudFront switch from a failed primary origin?",
    answer: "Use an origin group with primary and secondary origins, plus configured failover status codes such as 504.",
    memory: "Origin group = primary + backup."
  },
  {
    id: "origin-methods",
    deck: "Development",
    question: "Which request methods support CloudFront origin failover?",
    answer: "GET, HEAD, and eligible OPTIONS requests. CloudFront does not fail over POST or PUT requests.",
    memory: "Failover is for safe reads, not writes."
  },
  {
    id: "api-proxies",
    deck: "Development",
    question: "AWS_PROXY or HTTP_PROXY?",
    answer: "Lambda proxy = AWS_PROXY. A general HTTP or Elastic Beanstalk backend = HTTP_PROXY.",
    memory: "Lambda is AWS; a website is HTTP."
  },
  {
    id: "appsync-cognito",
    deck: "Development",
    question: "AppSync or Cognito Sync?",
    answer: "AppSync supports shared real-time multi-user data. Cognito Sync handles one user’s data across their devices.",
    memory: "AppSync = people share; Cognito Sync = my devices share."
  },
  {
    id: "xray-subsegment",
    deck: "Development",
    question: "Where does X-Ray record downstream calls?",
    answer: "Subsegments record calls to AWS services, HTTP APIs, and databases within the main segment.",
    memory: "Main work = segment; calls it makes = subsegments."
  },
  {
    id: "ecs-spread",
    deck: "Development",
    question: "Which ECS strategy improves Availability Zone distribution?",
    answer: "Use spread with attribute:ecs.availability-zone.",
    memory: "Spread = survive; binpack = save."
  },
  {
    id: "lambda-reserved",
    deck: "Development",
    question: "What does Lambda reserved concurrency provide?",
    answer: "It guarantees capacity for the function and also sets its maximum concurrent executions.",
    memory: "Reserved = guaranteed and capped."
  },
  {
    id: "lambda-provisioned",
    deck: "Development",
    question: "What is Lambda provisioned concurrency for?",
    answer: "It keeps execution environments pre-initialized to reduce cold starts.",
    memory: "Provisioned = pre-warmed."
  },
  {
    id: "kinesis-reshard",
    deck: "Development",
    question: "When should you split or merge Kinesis shards?",
    answer: "Split a hot shard to increase capacity. Merge adjacent quiet shards to reduce capacity and cost.",
    memory: "Hot? Split. Quiet? Merge."
  },
  {
    id: "elastic-data",
    deck: "Development",
    question: "CloudFront or DynamoDB for elastic database capacity?",
    answer: "DynamoDB supplies elastic database capacity. CloudFront is a CDN and cache.",
    memory: "CloudFront delivers; DynamoDB stores."
  },
  {
    id: "xray-permissions",
    deck: "Troubleshooting",
    question: "X-Ray console user or X-Ray daemon—which policy?",
    answer: "Console viewing needs AWSXrayReadOnlyAccess. A daemon uploading traces needs AWSXRayDaemonWriteAccess.",
    memory: "People read; daemons write."
  },
  {
    id: "beanstalk-cron",
    deck: "Troubleshooting",
    question: "How are scheduled Elastic Beanstalk worker tasks defined?",
    answer: "Add cron.yaml to the application source bundle.",
    memory: "Scheduled worker = cron.yaml."
  },
  {
    id: "xray-data-types",
    deck: "Troubleshooting",
    question: "X-Ray annotation or metadata?",
    answer: "Annotations are indexed and searchable. Metadata stores extra non-indexed detail.",
    memory: "Annotation = ask/search; metadata = more detail."
  },
  {
    id: "api-cache-metrics",
    deck: "Troubleshooting",
    question: "Why are API Gateway CacheHitCount and CacheMissCount absent?",
    answer: "API caching is not enabled. Other API Gateway metrics can still appear normally.",
    memory: "No cache, no cache metrics."
  },
  {
    id: "api-errors",
    deck: "Troubleshooting",
    question: "API Gateway 502 versus 504?",
    answer: "502 usually means an invalid Lambda proxy response. 504 means the integration timed out.",
    memory: "502 = format; 504 = too slow."
  },
  {
    id: "vpc-flow-logs",
    deck: "Troubleshooting",
    question: "Which service captures IP traffic through VPC network interfaces?",
    answer: "VPC Flow Logs. CloudTrail records AWS API activity instead.",
    memory: "Traffic flows; API actions trail."
  },
  {
    id: "beanstalk-xray",
    deck: "Troubleshooting",
    question: "How should Elastic Beanstalk start the X-Ray daemon?",
    answer: "Enable it through the Elastic Beanstalk console or an .ebextensions xray-daemon configuration file.",
    memory: "Beanstalk configures; plain EC2 uses user data."
  },
  {
    id: "cloudwatch-agent",
    deck: "Troubleshooting",
    question: "How do you collect EC2 memory, swap, disk, and process metrics?",
    answer: "Install and configure the unified CloudWatch agent on the instance.",
    memory: "Inside the operating system = agent."
  },
  {
    id: "xray-namespace",
    deck: "Troubleshooting",
    question: "Which X-Ray subsegment namespace identifies downstream calls?",
    answer: "Use aws for AWS SDK calls and remote for other downstream services.",
    memory: "AWS stays aws; everything else is remote."
  },
  {
    id: "xray-search-api",
    deck: "Troubleshooting",
    question: "Which X-Ray API finds trace IDs and annotations?",
    answer: "GetTraceSummaries finds matching trace IDs and annotations. BatchGetTraces then retrieves complete traces.",
    memory: "Summaries first, full traces second."
  },
  {
    id: "lambda-vpc-internet",
    deck: "Troubleshooting",
    question: "A VPC-connected Lambda lost internet access. What does it need?",
    answer: "A route through a NAT gateway or NAT instance, plus security-group outbound access.",
    memory: "Private Lambda exits through NAT."
  },
  {
    id: "kinesis-dedup",
    deck: "Troubleshooting",
    question: "How should a Kinesis consumer handle duplicate records?",
    answer: "Embed a unique primary key in each record and make processing idempotent so duplicates can be detected.",
    memory: "Retries duplicate; IDs deduplicate."
  },
  {
    id: "ec2-xray-daemon",
    deck: "Troubleshooting",
    question: "How should an EC2 Auto Scaling group run the X-Ray daemon?",
    answer: "Install and start the daemon from the launch template’s user-data script, with an instance role that can upload traces.",
    memory: "New EC2 boots; user data starts the daemon."
  },
  {
    id: "rds-enhanced",
    deck: "Troubleshooting",
    question: "How do you see per-process CPU and memory on an RDS instance?",
    answer: "Enable RDS Enhanced Monitoring, which gathers operating-system metrics through an agent.",
    memory: "RDS processes = Enhanced Monitoring."
  },
  {
    id: "lambda-xray-env",
    deck: "Troubleshooting",
    question: "Which Lambda environment variables are associated with X-Ray?",
    answer: "_X_AMZN_TRACE_ID carries trace context; AWS_XRAY_CONTEXT_MISSING configures missing-context behavior.",
    memory: "Trace ID + missing-context rule."
  },
  {
    id: "select-two",
    deck: "Troubleshooting",
    question: "How should you approach a Select TWO question?",
    answer: "Judge each option independently and prove which exact requirement it satisfies before choosing it.",
    memory: "One right answer still earns zero—prove both."
  }
];
